const RELEASES_URL =
  'https://api.github.com/repos/SnP-Potato/Live-Peninsula-Release/releases?per_page=100';

export type GithubAsset = {
  name: string;
  browser_download_url: string;
};

export type GithubRelease = {
  tag_name: string;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  assets: GithubAsset[];
};

export async function fetchGithubReleases(): Promise<GithubRelease[]> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(RELEASES_URL, {
    headers,
    next: { revalidate: 600 },
  });
  if (!res.ok) throw new Error(`GitHub releases request failed: ${res.status}`);

  return res.json();
}

export function compareVersions(a: string, b: string) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}
