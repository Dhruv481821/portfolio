import { useEffect, useState } from "react";

export interface GhRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  pushed_at: string;
}

interface GhUser {
  public_repos: number;
  followers: number;
}

interface GhEvent {
  type: string;
  created_at: string;
  payload?: { size?: number };
}

export interface GithubData {
  user: GhUser;
  repos: GhRepo[];
  /** yyyy-mm-dd (UTC) -> activity count, public events only, last ~90 days. */
  activity: Record<string, number>;
}

export type GithubState =
  | { status: "idle" | "loading" }
  | { status: "error" }
  | { status: "ready"; data: GithubData };

const TTL_MS = 60 * 60 * 1000;
const API = "https://api.github.com";

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  return (await res.json()) as T;
}

function buildActivity(events: GhEvent[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const e of events) {
    const day = e.created_at.slice(0, 10);
    // A push can carry several commits; count them so busy days read as busy.
    const weight = e.type === "PushEvent" ? Math.max(1, e.payload?.size ?? 1) : 1;
    out[day] = (out[day] ?? 0) + weight;
  }
  return out;
}

/**
 * Loads public GitHub data in the visitor's browser.
 *
 * - `enabled` lets the caller defer the network work until the section is on screen.
 * - Results are cached in sessionStorage for an hour: the unauthenticated GitHub API
 *   allows only 60 requests/hour per IP, and this section needs 4 per load.
 * - Any failure (rate limit, offline) resolves to `error`, and the UI falls back to
 *   static content instead of showing a broken widget.
 */
export function useGithubData(username: string, enabled: boolean): GithubState {
  const [state, setState] = useState<GithubState>({ status: "idle" });

  useEffect(() => {
    if (!enabled) return;
    const key = `gh-data:${username}`;
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const cached = JSON.parse(raw) as { at: number; data: GithubData };
        if (Date.now() - cached.at < TTL_MS) {
          setState({ status: "ready", data: cached.data });
          return;
        }
      }
    } catch {
      /* storage unavailable or corrupt: fetch fresh */
    }

    const controller = new AbortController();
    setState({ status: "loading" });

    (async () => {
      try {
        const [user, repos, e1, e2, e3] = await Promise.all([
          getJson<GhUser>(`${API}/users/${username}`, controller.signal),
          getJson<GhRepo[]>(
            `${API}/users/${username}/repos?per_page=100&sort=pushed`,
            controller.signal
          ),
          getJson<GhEvent[]>(
            `${API}/users/${username}/events/public?per_page=100&page=1`,
            controller.signal
          ),
          getJson<GhEvent[]>(
            `${API}/users/${username}/events/public?per_page=100&page=2`,
            controller.signal
          ).catch(() => [] as GhEvent[]),
          getJson<GhEvent[]>(
            `${API}/users/${username}/events/public?per_page=100&page=3`,
            controller.signal
          ).catch(() => [] as GhEvent[]),
        ]);
        const data: GithubData = {
          user,
          repos: repos.filter((r) => !r.fork),
          activity: buildActivity([...e1, ...e2, ...e3]),
        };
        try {
          sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
        } catch {
          /* ignore quota errors */
        }
        setState({ status: "ready", data });
      } catch (err) {
        if ((err as Error).name !== "AbortError") setState({ status: "error" });
      }
    })();

    return () => controller.abort();
  }, [username, enabled]);

  return state;
}
