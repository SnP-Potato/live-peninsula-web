import { NextResponse } from 'next/server';
import { compareVersions, fetchGithubReleases } from '@/lib/github-releases';

const DMG_NAME = /(\d+\.\d+\.\d+)\.dmg$/;

export async function GET() {
  try {
    const releases = await fetchGithubReleases();

    const latest = releases
      .filter((release) => !release.draft && !release.prerelease)
      .flatMap((release) => release.assets)
      .flatMap((asset) => {
        const version = DMG_NAME.exec(asset.name)?.[1];
        return version ? [{ version, url: asset.browser_download_url }] : [];
      })
      .sort((a, b) => compareVersions(b.version, a.version))[0];
    if (!latest) throw new Error('No release assets found');

    return NextResponse.redirect(latest.url);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}
