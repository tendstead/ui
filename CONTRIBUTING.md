# Contributing

With Node and npm, run `make deps` for a locked install, `make fmt` to format
sources and `make check-local` for package generation, Svelte checks and
single-worker unit tests. Run `make check` with Docker Compose for the full
verification suite including browser, consumer and visual tests.

## Pull requests and issues

Use the PR template to describe the change, validation, release impact, and
whether AI was used. When AI was used, name the tools and models if known,
describe their contribution, and explain how the work was reviewed and validated.
Use the bug report or feature request form when opening an issue.

Choose exactly one release label on each PR: `release:none`, `release:patch`,
`release:minor`, or `release:major`. During `0.x`, breaking changes use
`release:minor` and must include migration notes; after `1.0`, they use
`release:major`. `release:none` means this merge does not request a release;
the code will still be included in the next release of the branch.
The Release label check validates selection. Configure it as a required check in
the repository's branch rules to prevent merging without a decision.
The release labels already exist in this repository. Maintainers select release impact; the PR template does
not ask contributors to choose a label.
See [the release guide](docs/releases.md) for publication and recovery details.

## Local development

Keep ordinary UI work local until reviewed. Preserve app boundaries;
do not introduce backend behavior, choose a license, deploy, or publish manually
as part of UI work. Publication from merged release-labelled PRs is handled by
the release workflow, including npm trusted publishing.

Run `npm ci`, then `npm run dev`. The package watcher writes built exports and Vite reloads the consuming demo. For a change, add a test for the observable break first; run `npm run verify` before review. `test:consumer` packs the real package and installs it into a fresh temporary directory, builds a standalone app, and SSR-renders it without browser globals. It requires npm registry/cache access and removes its fixture afterward.

## Shared component translations

Put all library-owned user-facing text in `src/lib/internal/messages.ts`,
including accessible names and descriptions. Add English and German entries
with the same key and read them through `getMessages(locale)`. The type check
enforces matching catalog keys. For new translated controls, test the rendered
label or accessible name in the demo's browser suite.

## Canonical screenshots

Playwright and its image must both remain **1.64.1**. Screenshot references use Chromium on `mcr.microsoft.com/playwright:v1.64.1-noble`, deterministic system fonts, en-US locale, Europe/Berlin timezone, reduced motion and fixed data. No external media is loaded. Do not update references on the host or from Firefox/WebKit. The focused 18-image matrix covers both apps, light/dark, long labels, services/account present/absent, zero badges, open drawers, short-height mobile, form content, and the desktop breakpoint. Behavior tests cover all specified viewports plus 767/768/769 px and 393x430 short mobile.

From this repository root on Linux, build the canonical browser image with
the pinned Node 26 runtime first:

```sh
docker build -f Dockerfile.test -t tendstead-ui-test:local .

# Compare (missing references fail; this command does not create them).
docker run --rm --ipc=host --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e CI=1 -v "$PWD:/work" -w /work \
  tendstead-ui-test:local npm run verify

# Explicit reference update only after deciding the visual change is intended.
docker run --rm --ipc=host --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e CI=1 -v "$PWD:/work" -w /work \
  tendstead-ui-test:local npm run test:visual:update
```

The mounted commands require Linux-compatible `node_modules` from `npm ci`. Docker Compose's test service alternatively installs dependencies in its image and exports reports. Compose containers may create report files as root; use the mounted command above to preserve host ownership. Do not add automatic baseline updates to CI. The config defaults to `updateSnapshots: 'none'`; the separate update command is the sole intended write path.

Review every new/changed PNG in `tests/screenshots/` at native size: content clearance, wraps, badges, selected state, focus, drawer reachability and neutral theme contrast. Run comparison again after update. Commit references with the change; include expected/actual/diff and trace evidence when discussing failures. Initial generated references are **provisional until the user reviews them**. No custom pixel tolerance, masked regions, disabled axe rules or skipped tests are currently used. A passing image comparison only detects changes from the reference; geometry and interaction assertions protect behavior independently.

## Manual acceptance before adopting in a real app

- Review both apps at 360x740, 393x873, 873x393, 1280x800, 1440x900, and 767/768/769 widths, with long labels and both themes.
- On a real phone, check portrait/landscape, browser chrome collapse, notch/home indicator safe areas, and thumb reach. Check the last control can scroll clear of the bottom bar.
- Open a form and the software keyboard; check inputs, drawer scrolling and close controls remain usable. The 393x430 automated case approximates reduced height but cannot emulate an actual keyboard or visual viewport behavior.
- Check touch, Tab/Shift+Tab, skip link, focus visibility, focus trap/return, Escape, backdrop dismissal, route close, screen-reader dialog/nav names, zoom and enlarged text.
- Verify actual consumer router integration, Back/Forward and modified link clicks; verify server authorization independently of link visibility.

Accessibility scans are automated assistance, not a complete accessibility audit. The package is ready for local review; real-device acceptance and a license/hosting decision remain separate work.
