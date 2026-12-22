import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { PROFILE } from "@/constants/profile";
import { PROJECTS } from "@/data/projects";
import { useGithubData, type GhRepo, type GithubData } from "@/hooks/useGithubData";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const GITHUB_USERNAME = "Dhruv481821";
const WEEKS = 13;
/** Muted, warm chart colours that sit next to the sand accent without fighting it. */
const LANG_COLORS = ["#d3bf8a", "#9bb59a", "#c98f6b", "#7fa3a8", "#b7a3c4", "#8c8c7a"];

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Builds a Sunday-aligned grid of the last WEEKS weeks, ending today. */
function buildGrid(activity: Record<string, number>) {
  const today = new Date();
  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - (WEEKS * 7 - 1) - end.getUTCDay());
  const cells: { key: string; count: number; future: boolean }[] = [];
  for (let i = 0; i < (WEEKS + 1) * 7; i++) {
    const d = new Date(start);
    d.setUTCDate(start.getUTCDate() + i);
    const key = dayKey(d);
    cells.push({ key, count: activity[key] ?? 0, future: d > end });
  }
  return cells;
}

function level(count: number) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

const LEVEL_MIX = [0, 28, 50, 75, 100];

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

function StatTile({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="rounded-2xl glass p-5">
      <p className="font-[var(--font-display)] text-3xl font-semibold">{value}</p>
      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-[var(--color-muted)]">
        {label}
      </p>
    </div>
  );
}

function ActivityGrid({ activity }: { activity: Record<string, number> }) {
  const cells = useMemo(() => buildGrid(activity), [activity]);
  const total = cells.reduce((n, c) => n + (c.future ? 0 : c.count), 0);
  const activeDays = cells.filter((c) => !c.future && c.count > 0).length;

  return (
    <GlassCard hover={false}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-sm uppercase tracking-wide text-[var(--color-muted)]">
          Public activity, last 3 months
        </h3>
        <p className="text-sm text-[var(--color-muted)]">
          <span className="font-semibold text-[var(--color-text)]">{total}</span> contributions
          across <span className="font-semibold text-[var(--color-text)]">{activeDays}</span> days
        </p>
      </div>
      <div
        role="img"
        aria-label={`${total} public contributions on ${activeDays} days in the last three months`}
        className="mt-5 grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-1"
        style={{ gridTemplateColumns: `repeat(${WEEKS + 1}, minmax(14px, 1fr))` }}
      >
        {cells.map((c) => (
          <span
            key={c.key}
            title={c.future ? undefined : `${c.count} on ${c.key}`}
            className="aspect-square rounded-[4px]"
            style={{
              visibility: c.future ? "hidden" : "visible",
              background:
                level(c.count) === 0
                  ? "color-mix(in srgb, var(--color-text) 7%, transparent)"
                  : `color-mix(in srgb, var(--color-electric) ${LEVEL_MIX[level(c.count)]}%, var(--color-surface))`,
            }}
          />
        ))}
      </div>
      <p className="mt-4 text-xs text-[var(--color-muted-dim)]">
        Counts public repositories only. Client and private work is not included.
      </p>
    </GlassCard>
  );
}

function LanguageBar({ repos }: { repos: GhRepo[] }) {
  const langs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [repos]);
  const total = langs.reduce((n, [, c]) => n + c, 0);
  if (total === 0) return null;

  return (
    <GlassCard hover={false}>
      <h3 className="font-mono text-sm uppercase tracking-wide text-[var(--color-muted)]">
        Languages by repository
      </h3>
      <div className="mt-5 flex h-3 overflow-hidden rounded-full" aria-hidden="true">
        {langs.map(([name, count], i) => (
          <span
            key={name}
            style={{ width: `${(count / total) * 100}%`, background: LANG_COLORS[i] }}
          />
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {langs.map(([name, count], i) => (
          <li key={name} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: LANG_COLORS[i] }}
            />
            <span>{name}</span>
            <span className="ml-auto font-mono text-xs text-[var(--color-muted)]">
              {Math.round((count / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

interface RepoCardData {
  key: string;
  name: string;
  description: string;
  href: string;
  language?: string | null;
  stars?: number;
  updated?: string;
}

function RepoCard({ repo }: { repo: RepoCardData }) {
  return (
    <motion.a
      variants={fadeUp}
      href={repo.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <GlassCard className="group h-full">
        <div className="flex items-center gap-2">
          <FaGithub size={16} className="shrink-0 text-[var(--color-muted)]" />
          <span className="truncate font-mono text-sm">{repo.name}</span>
          <ArrowUpRight
            size={14}
            className="ml-auto shrink-0 text-[var(--color-muted)] transition-colors group-hover:text-[var(--color-electric)]"
          />
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-[var(--color-muted)]">{repo.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--color-muted)]">
          {repo.language && <span className="font-mono">{repo.language}</span>}
          {typeof repo.stars === "number" && repo.stars > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star size={12} /> {repo.stars}
            </span>
          )}
          {repo.updated && <span className="ml-auto">Updated {repo.updated}</span>}
        </div>
      </GlassCard>
    </motion.a>
  );
}

function liveRepos(data: GithubData): RepoCardData[] {
  return data.repos
    .filter((r) => r.description)
    .slice(0, 6)
    .map((r) => ({
      key: r.name,
      name: r.name,
      description: r.description ?? "",
      href: r.html_url,
      language: r.language,
      stars: r.stargazers_count,
      updated: timeAgo(r.pushed_at),
    }));
}

function fallbackRepos(): RepoCardData[] {
  return PROJECTS.filter((p) => p.github)
    .slice(0, 6)
    .map((p) => ({
      key: p.id,
      name: p.title,
      description: p.tagline,
      href: p.github as string,
      language: p.techStack[0],
    }));
}

export function GitHubSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px 0px" });
  const state = useGithubData(GITHUB_USERNAME, inView);
  const data = state.status === "ready" ? state.data : null;
  const repos = data ? liveRepos(data) : fallbackRepos();
  const totalStars = data ? data.repos.reduce((n, r) => n + r.stargazers_count, 0) : 0;

  return (
    <section ref={ref} id="github" className="relative py-24 md:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="GitHub"
          title="Where the code actually lives"
          description="Public repositories and recent activity, pulled live from GitHub."
        />

        <div className="mb-6 flex flex-col gap-5 rounded-3xl glass p-6 sm:flex-row sm:items-center">
          <img
            src={`https://github.com/${GITHUB_USERNAME}.png?size=160`}
            alt={`${PROFILE.name} on GitHub`}
            width={80}
            height={80}
            loading="lazy"
            className="h-20 w-20 rounded-2xl border border-[var(--color-border)] object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="font-[var(--font-display)] text-xl font-semibold">{PROFILE.name}</p>
            <p className="font-mono text-sm text-[var(--color-muted)]">@{GITHUB_USERNAME}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-electric)] px-5 py-2.5 text-sm font-medium text-[var(--color-on-accent)] transition-opacity hover:opacity-90"
            >
              <FaGithub size={16} /> Follow on GitHub
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass glass-hover px-5 py-2.5 text-sm font-medium"
            >
              <SiLeetcode size={16} /> LeetCode
            </a>
          </div>
        </div>

        {data && (
          <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatTile value={data.user.public_repos} label="Public repos" />
            <StatTile value={data.user.followers} label="Followers" />
            <StatTile value={totalStars} label="Stars earned" />
            <StatTile
              value={new Set(data.repos.map((r) => r.language).filter(Boolean)).size}
              label="Languages"
            />
          </div>
        )}

        {data && (
          <div className="mb-6 grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
            <ActivityGrid activity={data.activity} />
            <LanguageBar repos={data.repos} />
          </div>
        )}

        {state.status === "loading" && (
          <p className="mb-6 text-sm text-[var(--color-muted)]" role="status">
            Loading live GitHub data…
          </p>
        )}

        <h3 className="mb-4 font-mono text-sm uppercase tracking-wide text-[var(--color-muted)]">
          {data ? "Recently active repositories" : "Featured repositories"}
        </h3>
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {repos.map((r) => (
            <RepoCard key={r.key} repo={r} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
