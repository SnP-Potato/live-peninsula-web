Live Peninsula Website

![macOS](https://img.shields.io/badge/mac%20os-000000?style=for-the-badge&logo=macos&logoColor=F0F0F0)
![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Release notes

The `/releases` page is synced from GitHub Releases in
[`SnP-Potato/Live-Peninsula-Release`](https://github.com/SnP-Potato/Live-Peninsula-Release/releases)
and refreshes every 10 minutes, so no code change is needed to publish notes.

1. Create a GitHub Release with a version tag such as `v2.1.0`. The `prod`
   release that Sparkle uses is ignored.
2. Write the notes as a bullet list, one `- ` per line. Other lines are ignored.

```markdown
- Added Lock Screen control from the notch.
- Fixed a bug where reconnecting an external monitor could leave a ghost notch window.
```

Drafts and pre-releases are skipped. If a version also exists in
`src/lib/releases.ts`, the GitHub Release wins. Set `GITHUB_TOKEN` to avoid
GitHub API rate limits (CI already does).

The download button (`/api/download`) redirects to the newest `*.dmg` asset
across those releases.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!