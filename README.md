# toast-brand-canonical

**This repository is the canonical source of truth for the Toast Weddings brand.** Edit only here. Every other location that holds Toast brand assets is a derivative and is deployed to or extracted from this repo, never edited directly.

## What's in here

| Path | What it is |
|---|---|
| `DESIGN.md` | **The brand specification.** Colors, typography, spacing, logo usage, hard brand rules. Read this first. Everything else in the repo is a supporting asset that `DESIGN.md` references. |
| `logos/` | The 4 approved Toast logo files. Wordmark SVG (amethyst + black), wordmark PNG fallback, and the circle favicon PNG. No other logo file is approved. |
| `tokens/brand-tokens.css` | CSS custom properties that codify the canonical color and typography tokens from `DESIGN.md` for direct stylesheet consumption. |
| `reference/` | Descriptive documentation: live-site brand extraction, brand-guide cross-check, full historical logo inventory. Read for context; do not treat as prescriptive — `DESIGN.md` is the prescription. |

## Canonical-or-derivative rule

Every Toast surface that uses brand assets is a derivative of this repository. The known derivatives:

- **HubSpot Files CDN** (`/hubfs/...` asset URLs on toastweddings.com) — deployed to from this repo
- **toast-portal** `src/styles.css` — imports tokens from this repo at next refactor
- **HubSpot CMS child themes** — import tokens from this repo at next refactor
- **Google Drive `Toast_Brand Assets_2024`** — frozen reference; superseded by this repo for any new use
- **`ToastHubspotPortals` archived branch `phase-2a-brand-tokens-archive`** — historical only; superseded by this repo

If a derivative disagrees with this repository, the derivative is wrong. Open a PR here to change the canonical; do not edit the derivative.

## What Claude Design reads

This repo is structured so Claude Design can extract a workspace-level Design System from it:

- `DESIGN.md` is the single structured brand spec Claude Design reads as the source of truth.
- `logos/` provides the approved logo files `DESIGN.md` references.
- `tokens/brand-tokens.css` provides the codified design tokens.

When the brand changes, update `DESIGN.md` in this repo, then re-sync the Claude Design workspace Design System. Claude Design's extraction is not a live per-render fetch; it is a sync step.

## Out of scope for this repo

The following are deliberately not part of this canonical:

- **Automation that auto-uploads to HubSpot Files** — scoped as a separate follow-on (a GitHub Action that publishes `logos/` and `tokens/` to the HubSpot CDN on push).
- **Refactoring derivative surfaces** to import from this repo — scoped per-derivative.
- **Cleanup of the Google Drive and ToastHubspotPortals locations** — deferred. This repo establishes the canonical; reducing the derivatives is follow-on work.

## License and ownership

Toast Weddings proprietary. All rights reserved. Public visibility on this repository is for ease of brand-consumer access (Claude Design extraction, contractor handoff, CDN-derived public assets) and does not constitute a license to reuse the assets outside Toast Weddings.
