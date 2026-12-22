export interface GitHubUserSummary {
  login: string;
  name: string | null;
  avatarUrl: string;
  htmlUrl: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  topics: string[];
}

export interface GitHubEventSummary {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
  summary: string;
}

export interface GitHubPortfolioPayload {
  configured: boolean;
  username: string;
  status: "ok" | "rate_limited" | "unavailable";
  user: GitHubUserSummary | null;
  repos: GitHubRepoSummary[];
  events: GitHubEventSummary[];
}

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "zaidanbasir-portfolio",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function formatEventSummary(eventType: string, repoName: string, payload?: Record<string, unknown>): string {
  switch (eventType) {
    case "PushEvent": {
      const commits = Array.isArray(payload?.commits) ? payload.commits.length : 0;
      return commits > 0 ? `Pushed ${commits} commit(s) to ${repoName}` : `Pushed updates to ${repoName}`;
    }
    case "CreateEvent":
      return `Created ${String(payload?.ref_type || "resource")} in ${repoName}`;
    case "PullRequestEvent":
      return `${String(payload?.action || "Updated")} pull request in ${repoName}`;
    case "IssuesEvent":
      return `${String(payload?.action || "Updated")} issue in ${repoName}`;
    case "WatchEvent":
      return `Starred ${repoName}`;
    case "ForkEvent":
      return `Forked ${repoName}`;
    default:
      return `${eventType.replace(/Event$/, "")} on ${repoName}`;
  }
}

export async function fetchGitHubPortfolioData(usernameInput?: string): Promise<GitHubPortfolioPayload> {
  const username = (usernameInput || process.env.GITHUB_USERNAME || "").trim();
  if (!username) {
    return {
      configured: false,
      username: "",
      status: "unavailable",
      user: null,
      repos: [],
      events: [],
    };
  }

  const headers = buildHeaders();

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6&type=owner`, {
        headers,
        next: { revalidate: 1800 },
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=8`, {
        headers,
        next: { revalidate: 900 },
      }),
    ]);

    if (userRes.status === 403 || userRes.status === 429 || reposRes.status === 403 || reposRes.status === 429) {
      return {
        configured: true,
        username,
        status: "rate_limited",
        user: null,
        repos: [],
        events: [],
      };
    }

    if (!userRes.ok) {
      return {
        configured: true,
        username,
        status: "unavailable",
        user: null,
        repos: [],
        events: [],
      };
    }

    const userData = (await userRes.json()) as Record<string, unknown>;
    const reposData = reposRes.ok ? ((await reposRes.json()) as Record<string, unknown>[]) : [];
    const eventsData = eventsRes.ok ? ((await eventsRes.json()) as Record<string, unknown>[]) : [];

    const user: GitHubUserSummary = {
      login: String(userData.login || username),
      name: userData.name ? String(userData.name) : null,
      avatarUrl: String(userData.avatar_url || ""),
      htmlUrl: String(userData.html_url || `https://github.com/${username}`),
      bio: userData.bio ? String(userData.bio) : null,
      publicRepos: Number(userData.public_repos || 0),
      followers: Number(userData.followers || 0),
      following: Number(userData.following || 0),
    };

    const repos: GitHubRepoSummary[] = reposData
      .filter((repo) => !repo.fork)
      .slice(0, 6)
      .map((repo) => ({
        id: Number(repo.id),
        name: String(repo.name || ""),
        fullName: String(repo.full_name || ""),
        description: repo.description ? String(repo.description) : null,
        htmlUrl: String(repo.html_url || ""),
        homepage: repo.homepage ? String(repo.homepage) : null,
        language: repo.language ? String(repo.language) : null,
        stargazersCount: Number(repo.stargazers_count || 0),
        forksCount: Number(repo.forks_count || 0),
        updatedAt: String(repo.updated_at || ""),
        topics: Array.isArray(repo.topics) ? repo.topics.map(String).slice(0, 4) : [],
      }));

    const events: GitHubEventSummary[] = eventsData.slice(0, 6).map((ev) => {
      const repoObj = (ev.repo as Record<string, unknown>) || {};
      const repoName = String(repoObj.name || "repository");
      const type = String(ev.type || "Activity");
      return {
        id: String(ev.id || `${type}-${repoName}-${String(ev.created_at || "")}`),
        type,
        repoName,
        createdAt: String(ev.created_at || ""),
        summary: formatEventSummary(type, repoName, ev.payload as Record<string, unknown> | undefined),
      };
    });

    return {
      configured: true,
      username,
      status: "ok",
      user,
      repos,
      events,
    };
  } catch {
    return {
      configured: true,
      username,
      status: "unavailable",
      user: null,
      repos: [],
      events: [],
    };
  }
}
