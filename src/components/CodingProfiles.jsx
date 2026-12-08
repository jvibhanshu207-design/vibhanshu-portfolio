import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  GitBranch,
  Github,
  Linkedin,
  Star,
  FileText,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function LeetCodeLogo({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039z"
        className="fill-slate-800 dark:fill-zinc-200"
      />
      <path
        d="M20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"
        fill="#FFA116"
      />
    </svg>
  );
}

function GeeksforGeeksLogo({ className = 'h-7 w-9' }) {
  return (
    <svg viewBox="0 0 48 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M22.3 12c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c3.76 0 6.98-2.31 8.33-5.58h-3.67c-.96 1.44-2.6 2.38-4.66 2.38-2.88 0-5.26-2.06-5.73-4.8h14.66c.05-.33.07-.66.07-1Zm-14.66-2c.47-2.74 2.85-4.8 5.73-4.8 2.88 0 5.26 2.06 5.73 4.8H7.64Z"
        fill="#2F8D46"
      />
      <path
        d="M25.7 12c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9c-3.76 0-6.98-2.31-8.33-5.58h3.67c.96 1.44 2.6 2.38 4.66 2.38 2.88 0 5.26-2.06 5.73-4.8H25.77c-.05-.33-.07-.66-.07-1Zm14.66-2c-.47-2.74-2.85-4.8-5.73-4.8-2.88 0-5.26 2.06-5.73 4.8h11.46Z"
        fill="#2F8D46"
      />
    </svg>
  );
}

function PlatformLogo({ id }) {
  if (id === 'leetcode') return <LeetCodeLogo className="h-7 w-7" />;
  if (id === 'geeksforgeeks') return <GeeksforGeeksLogo className="h-7 w-9" />;
  return <Code2 className="h-7 w-7 text-indigo-500" aria-hidden="true" />;
}

function CodingProfileCard({ profile, index }) {
  const [liveStats, setLiveStats] = useState(null);
  const [loading, setLoading] = useState(Boolean(profile.statsEndpoint));

  useEffect(() => {
    if (!profile.statsEndpoint) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5500);

    async function fetchStats() {
      try {
        const res = await fetch(profile.statsEndpoint, { signal: controller.signal });
        if (!res.ok) throw new Error('Failed to load profile stats');
        const data = await res.json();

        if (profile.id === 'leetcode' && typeof data.totalSolved === 'number') {
          setLiveStats({
            kind: 'leetcode',
            totalSolved: data.totalSolved,
            easySolved: typeof data.easySolved === 'number' ? data.easySolved : 0,
            mediumSolved: typeof data.mediumSolved === 'number' ? data.mediumSolved : 0,
            hardSolved: typeof data.hardSolved === 'number' ? data.hardSolved : 0,
          });
        } else if (profile.id === 'geeksforgeeks' && typeof data.totalProblemsSolved === 'number') {
          setLiveStats({
            kind: 'gfg',
            totalProblemsSolved: data.totalProblemsSolved,
            codingScore: data.codingScore,
            instituteRank: data.instituteRank,
          });
        }
      } catch {
        setLiveStats(null);
      } finally {
        window.clearTimeout(timeoutId);
        setLoading(false);
      }
    }

    fetchStats();

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [profile.id, profile.statsEndpoint]);

  const isLeetCode = profile.id === 'leetcode';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 ${
        isLeetCode
          ? 'hover:border-amber-400/70 hover:shadow-amber-500/10 dark:hover:border-amber-500/40'
          : 'hover:border-emerald-400/70 hover:shadow-emerald-500/10 dark:hover:border-emerald-500/40'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${
          isLeetCode
            ? 'from-amber-500 via-orange-400 to-yellow-400'
            : 'from-emerald-600 via-green-500 to-teal-400'
        }`}
      />

      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                isLeetCode
                  ? 'border-amber-200/80 bg-amber-50/70 dark:border-amber-500/25 dark:bg-amber-500/10'
                  : 'border-emerald-200/80 bg-emerald-50/70 dark:border-emerald-500/25 dark:bg-emerald-500/10'
              }`}
            >
              <PlatformLogo id={profile.id} />
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-zinc-100">
                {profile.platform}
              </h3>
              <p className="mt-0.5 font-mono text-xs font-medium text-slate-500 dark:text-zinc-400">
                @{profile.username}
              </p>
            </div>
          </div>

          {liveStats ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Live Stats
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              <CheckCircle2 className="h-3 w-3 text-indigo-500" aria-hidden="true" />
              Verified
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {profile.tagline}
        </p>

        {loading ? (
          <div className="mt-6 grid grid-cols-3 gap-3" aria-busy="true" aria-label="Loading stats">
            <div className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-zinc-800" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-zinc-800" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-100 dark:bg-zinc-800" />
          </div>
        ) : liveStats?.kind === 'leetcode' ? (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/70">
              <span className="text-xs font-medium text-slate-600 dark:text-zinc-400">
                Total Problems Solved
              </span>
              <span className="font-heading text-xl font-extrabold text-slate-900 dark:text-zinc-50">
                {liveStats.totalSolved}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-3 py-2.5 text-center dark:border-emerald-500/20 dark:bg-emerald-500/10">
                <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  Easy
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-emerald-800 dark:text-emerald-200">
                  {liveStats.easySolved}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200/70 bg-amber-50/70 px-3 py-2.5 text-center dark:border-amber-500/20 dark:bg-amber-500/10">
                <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                  Medium
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-amber-800 dark:text-amber-200">
                  {liveStats.mediumSolved}
                </p>
              </div>
              <div className="rounded-xl border border-rose-200/70 bg-rose-50/70 px-3 py-2.5 text-center dark:border-rose-500/20 dark:bg-rose-500/10">
                <p className="text-[11px] font-medium text-rose-700 dark:text-rose-300">
                  Hard
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-rose-800 dark:text-rose-200">
                  {liveStats.hardSolved}
                </p>
              </div>
            </div>
          </div>
        ) : liveStats?.kind === 'gfg' ? (
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {liveStats.codingScore !== undefined && (
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center dark:border-zinc-800 dark:bg-zinc-950/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  Coding Score
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-slate-900 dark:text-zinc-100">
                  {liveStats.codingScore}
                </p>
              </div>
            )}
            <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center dark:border-zinc-800 dark:bg-zinc-950/70">
              <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                Solved
              </p>
              <p className="mt-0.5 font-heading text-lg font-bold text-slate-900 dark:text-zinc-100">
                {liveStats.totalProblemsSolved}
              </p>
            </div>
            {liveStats.instituteRank !== undefined && (
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center dark:border-zinc-800 dark:bg-zinc-950/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  Rank
                </p>
                <p className="mt-0.5 font-heading text-lg font-bold text-slate-900 dark:text-zinc-100">
                  {liveStats.instituteRank}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-zinc-400">Profile Handle</span>
              <span className="font-mono font-semibold text-slate-800 dark:text-zinc-200">
                {profile.username}
              </span>
            </div>
            <p className="mt-2 truncate font-mono text-[11px] text-slate-500 dark:text-zinc-500">
              {profile.url.replace(/^https?:\/\//, '')}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5 dark:border-zinc-800">
        <a
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xs transition duration-200 ${
            isLeetCode
              ? 'bg-slate-900 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-500'
              : 'bg-emerald-700 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500'
          }`}
        >
          <span>{profile.buttonLabel}</span>
          <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

function GitHubReposCard({ github }) {
  const [userMeta, setUserMeta] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5500);

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(github.userApi, { signal: controller.signal }),
          fetch(github.reposApi, { signal: controller.signal }),
        ]);

        if (userRes.ok) {
          const u = await userRes.json();
          if (typeof u.public_repos === 'number') {
            setUserMeta({
              publicRepos: u.public_repos,
              followers: typeof u.followers === 'number' ? u.followers : 0,
            });
          }
        }

        if (reposRes.ok) {
          const list = await reposRes.json();
          if (Array.isArray(list)) {
            setRepos(
              list.slice(0, 4).map((repo) => ({
                id: repo.id,
                name: repo.name,
                description: repo.description,
                url: repo.html_url,
                language: repo.language,
                stars: repo.stargazers_count || 0,
              }))
            );
          }
        }
      } catch {
        setRepos([]);
      } finally {
        window.clearTimeout(timeoutId);
        setLoading(false);
      }
    }

    loadGitHub();

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [github.userApi, github.reposApi]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: 0.12 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-slate-800 via-indigo-600 to-violet-500 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-900 transition-transform duration-300 group-hover:scale-105 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white">
              <Github className="h-6 w-6" aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-zinc-100">
                GitHub Repositories
              </h3>
              <p className="mt-0.5 font-mono text-xs font-medium text-slate-500 dark:text-zinc-400">
                @{github.username}
              </p>
            </div>
          </div>

          {userMeta && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500" />
              {userMeta.publicRepos} Public Repos
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {github.tagline}
        </p>

        {/* Live Repositories Preview */}
        {loading ? (
          <div className="mt-5 space-y-2.5" aria-busy="true" aria-label="Loading repositories">
            <div className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-zinc-800" />
            <div className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-zinc-800" />
            <div className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-zinc-800" />
          </div>
        ) : repos.length > 0 ? (
          <ul className="mt-5 space-y-2.5" aria-label="Recent GitHub repositories">
            {repos.map((repo) => (
              <li key={repo.id}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/repo flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 transition hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <GitBranch
                        className="h-3.5 w-3.5 shrink-0 text-indigo-500"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-xs font-semibold text-slate-900 group-hover/repo:text-indigo-600 dark:text-zinc-100 dark:group-hover/repo:text-indigo-400">
                        {repo.name}
                      </span>
                    </div>
                    {repo.description && (
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-zinc-400">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 text-[11px] text-slate-500 dark:text-zinc-400">
                    {repo.language && (
                      <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 shadow-2xs dark:bg-zinc-800 dark:text-zinc-300">
                        {repo.language}
                      </span>
                    )}
                    {repo.stars > 0 && (
                      <span className="inline-flex items-center gap-0.5 font-mono">
                        <Star className="h-3 w-3 text-amber-400" aria-hidden="true" />
                        {repo.stars}
                      </span>
                    )}
                    <ExternalLink className="h-3.5 w-3.5 opacity-60 group-hover/repo:opacity-100" aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-zinc-400">GitHub Handle</span>
              <span className="font-mono font-semibold text-slate-800 dark:text-zinc-200">
                @{github.username}
              </span>
            </div>
            <p className="mt-2 truncate font-mono text-[11px] text-slate-500 dark:text-zinc-500">
              {github.profileUrl.replace(/^https?:\/\//, '')}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5 dark:border-zinc-800">
        <a
          href={github.reposUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xs transition duration-200 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
        >
          <span>View GitHub Repositories</span>
          <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

function LinkedInPostsCard({ linkedin }) {
  const hasFeaturedPosts = Array.isArray(linkedin.featuredPosts) && linkedin.featuredPosts.length > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: 0.16 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-sky-400/70 hover:shadow-xl hover:shadow-sky-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-sky-500/40"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0A66C2] via-sky-500 to-cyan-400 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-sky-200/80 bg-sky-50/80 text-[#0A66C2] transition-transform duration-300 group-hover:scale-105 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-400">
              <Linkedin className="h-6 w-6" aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-zinc-100">
                LinkedIn Posts &amp; Activity
              </h3>
              <p className="mt-0.5 font-mono text-xs font-medium text-slate-500 dark:text-zinc-400">
                in/{linkedin.handle}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            Active
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {linkedin.headline}
        </p>

        {/* Topics / Posts Preview */}
        {hasFeaturedPosts ? (
          <ul className="mt-5 space-y-2.5" aria-label="Featured LinkedIn posts">
            {linkedin.featuredPosts.map((post, idx) => (
              <li key={idx}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs transition hover:border-sky-300 dark:border-zinc-800 dark:bg-zinc-950/70 dark:hover:border-sky-500/40"
                >
                  <span className="flex items-center gap-2 font-medium text-slate-800 dark:text-zinc-200">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-sky-500" aria-hidden="true" />
                    <span className="truncate">{post.title}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
            <p className="text-xs font-medium text-slate-700 dark:text-zinc-300">
              Updates, DSA milestones &amp; project reflections
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
              View my latest posts, learning updates, and academic milestones directly on LinkedIn.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {linkedin.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-sky-700 shadow-2xs dark:bg-zinc-900 dark:text-sky-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-5 sm:flex-row dark:border-zinc-800">
        <a
          href={linkedin.postsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-4 py-3 text-sm font-semibold text-white shadow-xs transition duration-200 hover:bg-[#004182]"
        >
          <span>View LinkedIn Posts</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={linkedin.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-400 hover:text-sky-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-sky-500/50 dark:hover:text-sky-300"
        >
          <span>Profile</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export function CodingProfiles() {
  const { codingProfiles, developerActivity } = portfolioData;

  return (
    <section
      id="coding-profiles"
      aria-labelledby="coding-profiles-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="coding-profiles-heading"
          eyebrow="DSA &amp; Developer Ecosystem"
          title="My Coding Profiles"
          subtitle="Live problem-solving stats, public GitHub repositories, and LinkedIn posts &amp; activity."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {codingProfiles.map((profile, index) => (
            <CodingProfileCard key={profile.id} profile={profile} index={index} />
          ))}

          <GitHubReposCard github={developerActivity.github} />
          <LinkedInPostsCard linkedin={developerActivity.linkedin} />
        </div>
      </div>
    </section>
  );
}
