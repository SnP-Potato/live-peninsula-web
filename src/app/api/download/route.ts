import { NextResponse } from 'next/server';
import { compareVersions, fetchGithubReleases } from '@/lib/github-releases';

const DMG_NAME = /(\d+\.\d+\.\d+)\.dmg$/;

// Only ever send people to a DMG attached to our own release repo, whatever
// the API returns.
const RELEASE_DOWNLOADS =
  'https://github.com/SnP-Potato/Live-Peninsula-Release/releases/download/';

function isOfficialDownload(url: string) {
  try {
    const { href, protocol, hostname } = new URL(url);
    return (
      protocol === 'https:' &&
      hostname === 'github.com' &&
      href.startsWith(RELEASE_DOWNLOADS)
    );
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const releases = await fetchGithubReleases();

    const latest = releases
      .filter((release) => !release.draft && !release.prerelease)
      .flatMap((release) => release.assets)
      .flatMap((asset) => {
        const version = DMG_NAME.exec(asset.name)?.[1];
        return version && isOfficialDownload(asset.browser_download_url)
          ? [{ version, url: asset.browser_download_url }]
          : [];
      })
      .sort((a, b) => compareVersions(b.version, a.version))[0];
    if (!latest) throw new Error('No release assets found');

    const res = NextResponse.redirect(latest.url);
    res.headers.set('Cache-Control', 'no-store');
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
