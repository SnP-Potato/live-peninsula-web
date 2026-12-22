import {
  compareVersions,
  fetchGithubReleases,
  type GithubRelease,
} from './github-releases';

export type Release = {
  version: string;
  title: string;
  date: string;
  highlights: string[];
};

// Notes from before releases were synced from GitHub. A GitHub Release with
// the same version takes precedence over these.
const staticReleases: Release[] = [
  {
    version: '2.0.0',
    title: 'Live Peninsula 2.0.0',
    date: 'September 30, 2026',
    highlights: [
      'Liquid Glass on the notch is now controlled by a single Glass Clarity slider (Settings > Notch Material).',
      'Redesigned the Tray tab.',
      'Dragging a file to the notch now opens the Tray automatically.',
      'Added a gold border to the Lock Screen music card and replaced its controls with Heart and AirPlay buttons, realigned to match.',
      'Refined the Studio screen.',
      'Changed the Bluetooth battery ring colors.',
      'Added an AirPods 3D model. This grows the app from 11 MB to 22 MB.',
      'Fixed a bug where the connection HUD reappeared when an AirPods profile changed.',
      'Fixed a build error with Xcode 27.',
      'Improved the overall app architecture.',
      'Rotated the Sparkle update signing key.',
    ],
  },
  {
    version: '1.1.4',
    title: 'Live Peninsula 1.1.4',
    date: 'July 7, 2026',
    highlights: [
      'Added Lock Screen control from the notch.',
      'Fixed a bug where reconnecting an external monitor could leave a ghost notch window floating over other apps.',
    ],
  },
  {
    version: '1.1.3',
    title: 'Live Peninsula 1.1.3',
    date: 'July 4, 2026',
    highlights: [
      'Fixed a bug related to Calendar.',
      'Added a Calendar access permission prompt that links directly to Settings.',
      'Replaced the battery icon with one that matches the macOS 27 design.',
    ],
  },
  {
    version: '1.1.2',
    title: 'Live Peninsula 1.1.2',
    date: 'July 1, 2026',
    highlights: [
      'Implemented Bluetooth device connection.',
      'Made animations feel more natural.',
      'Redesigned the app icon with a Liquid Glass effect for a deeper, more dimensional look.',
      'Fixed a bug that caused the Charging Live Activity to appear repeatedly on its own.',
    ],
  },
];

const VERSION_TAG = /^v?(\d+\.\d+\.\d+)$/;

function toRelease(release: GithubRelease): Release | null {
  const version = VERSION_TAG.exec(release.tag_name)?.[1];
  if (!version || !release.published_at) return null;
  if (release.draft || release.prerelease) return null;

  const highlights = (release.body ?? '')
    .split(/\r?\n/)
    .map((line) => line.match(/^\s*[-*]\s+(.+?)\s*$/)?.[1])
    .filter((line): line is string => Boolean(line));
  if (highlights.length === 0) return null;

  return {
    version,
    title: `Live Peninsula ${version}`,
    date: new Date(release.published_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'Asia/Seoul',
    }),
    highlights,
  };
}

export async function getReleases(): Promise<Release[]> {
  let remote: Release[] = [];
  try {
    remote = (await fetchGithubReleases())
      .map(toRelease)
      .filter((release): release is Release => release !== null);
  } catch (err) {
    console.error(err);
  }

  const byVersion = new Map<string, Release>();
  for (const release of [...staticReleases, ...remote]) {
    byVersion.set(release.version, release);
  }

  return [...byVersion.values()].sort((a, b) =>
    compareVersions(b.version, a.version)
  );
}
