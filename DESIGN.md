# Toast Weddings — Brand Design System

**Canonical brand specification.** This document is the source of truth for Toast Weddings visual identity. Every Toast surface (marketing site, portals, sidebar, email, decks, social, merch) derives from this spec. When this file and a live surface disagree, the live surface is wrong and must reconcile.

**Source authority:** the 2024 Toast Brand Style Guide authored by Abigail Rappaport (`Toast_BrandStyleGuide.pdf`, created 2024-05-14). Values transcribed verbatim from that guide are marked **canonical**. Values observed only on the live marketing site or portal are marked **observed (live drift)** and noted as reconciliation targets, not as values to inherit.

**Last updated:** 2026-12-14 (Zach's brand decisions 1-11, approved on the decisions page: dark palette §2.6, chart set §2.7, overlay §2.8, Poppins 800 on buttons §3.1, monospace §3.5, shadows §4.2, header CTA §1.2, website rulings §2.5/§3.3, token file §8).

---

## 1. Brand Identity Rules (hard rules — apply everywhere)

1. **Wordmark is always the cursive "Toast."** Never set as plain lowercase type. Never substitute a monogram. Never letter-space, outline, drop-shadow, or recolor outside the approved color set in §3.
2. **Primary orange (`#D35431`) is for primary CTAs only.** Not for body text, headings, surfaces, decorative panels, or chart axes. A "primary CTA" is the single highest-emphasis action on a view (book a call, submit a quote, sign a document). Secondary actions take amethyst per §6.2. **Site chrome (Zach 2026-12-14):** the sticky header's "Book a call" button on toastweddings.com is site chrome, not part of the page body, so a page body may still have its own one orange primary action. Orange is never a background (bands, panels, chips, tags): a band that needs a call to action is Pastel Violet with a standard orange button.
3. **Amethyst (`#76708E`) is for the wordmark and for text links.** Both must remain amethyst on every surface; do not recolor the wordmark or links to fit a section background. Secondary CTAs may also use amethyst.
4. **Surfaces are warm.** Use the warm beige white (`#F5F3EF`) and pastel violet (`#E6E1E7`) for off-white sections. Cool greys (`#F5F5F5`, `#FAFAFA`, `#F0F0F0`) are NOT Toast surfaces — any cool-grey background on a Toast surface is drift from a non-canonical source and must reconcile back to a warm equivalent.
5. **No em dashes or en dashes in customer-facing copy.** Em dashes (`—`), en dashes (`–`), and Unicode math glyphs are ASCII-substituted (commas, periods, parentheses) before any external send. Hyphens for compound words are allowed. This rule applies to subject lines, email body, SMS, quote prose, review responses, social captions, and any text a client may see.
6. **No emojis in client-facing communication.** No emojis in subject lines, email body, or SMS. Encoding corruption + voice violation.
7. **Tagline (verbatim):** "Remember your day the way you want to." This is the canonical phrasing. Do not paraphrase, retitle, or rephrase for SEO or copy variation. Sentence-case (as quoted) and title-case (as rendered in the marketing h1 — "Remember Your Day The Way You Want To") are both approved.

---

## 2. Color Palette

All values are **canonical** unless explicitly marked otherwise. The six named brand colors are the complete sanctioned palette. Tints, shades, or off-brand hues are NOT canonical without an explicit addition to this document.

### 2.1 Named brand colors (canonical, 2024 brand guide)

| Token | Brand name | Hex | rgb() | Role |
|---|---|---|---|---|
| `--brand-primary` | **Lennon** | `#D35431` | `rgb(211, 84, 49)` | Primary CTAs only (per §1.2). Never body, never surface. |
| `--brand-secondary` | **Amethyst** | `#76708E` | `rgb(118, 112, 142)` | Wordmark color, text-link color, secondary CTA color. |
| `--brand-tertiary` | **Delilac** | `#C0BBE0` | `rgb(192, 187, 224)` | Light lavender. Reserved accent — campaign moments, decorative panels. Not currently deployed on the live marketing site; available for future use. |
| `--surface-accent` | **Pastel Violet** | `#E6E1E7` | `rgb(230, 225, 231)` | Soft accent surface — utility bars, FAQ section backgrounds, hero accents. |
| `--surface-warm-white` | **White** | `#F5F3EF` | `rgb(245, 243, 239)` | Warm beige off-white. The canonical "white" surface for non-pure-white sections. |
| `--text-primary` | **Black** | `#231D1F` | `rgb(35, 29, 31)` | Warm near-black. Canonical text and heading color. |

Pure white (`#FFFFFF`) and pure black (`#000000`) are utility values for card surfaces and inversions; they are not named brand colors. Use them sparingly and never in place of Warm White or canonical Black.

### 2.2 Derived values (defensible extensions, not in the brand guide)

These extend the named palette for UI states (hover, active, soft fill, border). Values were derived for the portal token layer (`tokens/brand-tokens.css`) and are approved for use anywhere a derived state is needed. They are **not** new brand colors — they are stateful derivations of the named brand colors above.

| Token | Hex | Derived from | Use |
|---|---|---|---|
| `--brand-primary-hover` | `#B8623D` | Darker shade of Lennon | Hover state on primary CTA |
| `--brand-primary-active` | `#9A4F30` | Darker still | Active / pressed state on primary CTA |
| `--brand-primary-soft` | `#FEF0E8` | Light tint of Lennon | Soft fill (e.g., active chip background) |
| `--brand-secondary-hover` | `#63547C` | Darker shade of Amethyst | Hover state on secondary CTA; also brand-themed form input border on marketing site |
| `--border-brand` | `#63547C` | Same as `--brand-secondary-hover` | Form input border for brand-themed forms |

### 2.3 Status / semantic colors (UI only, not brand)

For application states (success, warning, danger, info). These are not named brand colors; they are semantic UI tokens. They exist because Toast applications need state communication and the brand palette has no equivalent. Marketing surfaces do not use these.

| Token | Hex | Soft variant |
|---|---|---|
| `--status-success` | `#246E2E` | `#E8F3EA` |
| `--status-warning` | `#B8722A` | `#FBF1E4` |
| `--status-danger` | `#DC2626` | `#FEF2F2` |
| `--status-info` | `#3D6EA6` | `#EEF3FA` |

### 2.4 Neutral text / border greys

| Token | Hex | Use |
|---|---|---|
| `--text-secondary` | `#555555` | Body secondary text |
| `--text-muted` | `#888888` | Muted / placeholder text |
| `--text-inverse` | `#FFFFFF` | Text on dark or brand-colored backgrounds |
| `--border` | `#E5E5E5` | Default border |
| `--border-strong` | `#C7C7C7` | Stronger border |

### 2.5 Known drifts on derivative surfaces (reconciliation targets)

These values appear on the live marketing site or portal but are NOT canonical. Listed here so derivatives know what to reconcile when they sync from this repo. Do not adopt these values in new surfaces.

| Drifted value | Canonical replacement | Where the drift exists | Notes |
|---|---|---|---|
| `#D25431` | `#D35431` (`--brand-primary`) | toast-portal `styles.css` (6 uses); toastweddings.com home "Get the most out of your wedding day" band, used as a background (Zach 2026-12-14: band becomes Pastel Violet with an orange button) | One-digit R-channel rounding drift. Visually identical; reconcile to canonical. |
| `#D97A4F` | (delete) | toast-portal `styles.css` (4 uses) | Portal-only "lighter orange" invention. Not in brand guide, not on marketing site. Eliminate. |
| `#FEF0E8` | retain as `--brand-primary-soft` | toast-portal | Approved as a derived state value per §2.2; not a new brand color. |
| `#382E3B` | `#231D1F` (`--text-primary`) | toastweddings.com headings + toast-portal | Both surfaces drift from canonical Black. Reconcile. |
| `#000000` for body text | `#231D1F` (`--text-primary`) | toastweddings.com body inherited | Pure black is not in the palette. Reconcile. |
| Cool greys `#F5F5F5`, `#F7F7F7`, `#FAFAFA`, `#F9F8FA`, `#F0EDF1` | `#F5F3EF` (`--surface-warm-white`) | toast-portal `styles.css` (multiple uses) | Portal trends cool; brand is warm. Reconcile per §1.4. |
| `#ECE1DD` (peach-pink) | `#E6E1E7` (`--surface-accent`) | toastweddings.com home page panels (Photography section, slider) | **Retired (Zach 2026-12-14).** Not a brand color; never reuse. |
| `#666666`, `#444444`, `#999999`, `#222222` | `#555555` / `#888888` / `#231D1F` (§2.4, §2.1) | toastweddings.com header side menu, footer menu, blog dates and titles (parent theme settings) | Found 2026-12-09 audit. Override in the child theme's `child.css`. |
| `#EEEEEE`, `#CCCCCC`, `#D9D9D9` (cool greys) | `#E6E1E7` (chips, dots) / `#E5E5E5` (rules, tracks) | toastweddings.com blog tag chips, slider dots, hr, form progress track | §1.4. |
| `#FF0000` | `#DC2626` (`--status-danger`) | toastweddings.com blog embedded form required mark | |
| Orange (`#D35431`) blog tag chips and city-page card labels | Pastel Violet chip with amethyst text; `#555555` label text | toastweddings.com blog posts; city pages (`city-market.module`) | §1.2: orange is for the primary action only. |
| `#F5F8FA` / `#253342` / `#4D4D4D` / `#212D3A` | brand-themed form fields per `tokens/brand-tokens.css` | toastweddings.com /contact form | HubSpot stock form-widget defaults that bypass the site theme. Apply brand theme to the form. |

---

### 2.6 Dark theme (Zach 2026-12-14, decision 1)

The Toast Console's dark palette is the brand dark palette. Any Toast surface with a dark mode uses these values. Same roles as light: orange only on the one primary action, amethyst family for links and accents, warm near-black ground.

| Role | Hex | Role | Hex |
|---|---|---|---|
| Background | `#1B1618` | Text | `#F5F3EF` |
| Surface (cards) | `#231D1F` | Secondary text | `#DDD7DA` |
| Raised surface | `#2C2528` | Muted text | `#B4ACB2` |
| Border | `#3D3538` | Strong border | `#524950` |
| Accent / links | `#ABA4C4` | Accent strong | `#C9C3DC` |
| Accent soft surface | `#3A3342` | Accent fill (buttons) | `#76708E`, hover `#63547C` |
| Primary CTA | `#D35431`, hover `#E0683F` | Disabled | `#524950` |
| Danger | `#F38B85` | Warning | `#E3A866` |
| Success | `#7CC48A` | Info | `#8FB0DA` |

Soft status fills in dark are the status color at about 12% opacity over the surface, not the light-mode soft colors. Shadows in dark: `0 1px 3px #00000059` and `0 8px 25px #00000073`.

**Dark status text variants, also ratified:** `#C0362C` (danger), `#4B7A52` (success), `#B07817` (warning). They are in use on Console pages' dark mode today and must not be "corrected" to the §2.3 light values.

### 2.7 Chart categorical colors (Zach 2026-12-14, decision 5)

Charts that tell categories apart (for example the five review sites) use brand colors in this order, never the status colors (they read as good and bad) and never a third party's logo color:

| Order | Hex | Name |
|---|---|---|
| 1 | `#76708E` | Amethyst |
| 2 | `#231D1F` | Black |
| 3 | `#C0BBE0` | Delilac |
| 4 | `#63547C` | Amethyst dark |
| 5 | `#E6E1E7` | Pastel Violet, with a 1px `#C7C7C7` outline |

Every series also carries a text label. Orange is not a chart color (§1.2). Contrast check before first use on a dark ground: on `#1B1618`, swap 2 for `#F5F3EF`.

### 2.8 Overlay (Zach 2026-12-14, decision 6c)

Modal and pop-up backdrops use one value: `--overlay: rgba(35, 29, 31, 0.5)` (Black at 50%).

## 3. Typography

### 3.1 Canonical type pair

| Role | Family | Weight | Source |
|---|---|---|---|
| Display / headings | **Fraunces** | 300 (Light) | Google Fonts |
| Body / UI | **Poppins** | 400 (Regular); 500-700 allowed for emphasis; **800 on primary button labels only** (Zach 2026-12-14) | Google Fonts |

Both fonts are Google Fonts; load via `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@300&family=Poppins:wght@400;500;600;700;800&display=swap">` or equivalent CSS `@font-face` loading.

**Fraunces weight policy:** weight `300` ("Light") is the canonical display weight per the 2024 brand guide. Any other Fraunces weight (400, 500, 600, 700, 900) is drift and must not ship on a Toast surface.

### 3.2 Heading and body specifications

| Element | Family | Size (px) | Weight | Notes |
|---|---|---|---|---|
| h1 (hero) | Fraunces | 80-102 | 300 | Letter-spacing `-2px` at sizes 90px+; `normal` below. |
| h2 (section) | Fraunces | 50-82 | 300 | Letter-spacing `normal`. |
| h3 (sub) | Fraunces | 30-36 | 300-400 | |
| Body | Poppins | 16-18 | 400 | Line-height 1.5 (~27px on 18px). Color: `--text-primary` for emphasis, `--text-secondary` for paragraph copy. |
| UI / button text | Poppins | 13-16 | 600-700; 800 on primary CTA labels only | Letter-spacing `1px` on primary CTA. Headings, numbers and other UI text never use 800. |
| Small / caption | Poppins | 12-14 | 400-600 | |

### 3.3 Known drift on derivative surfaces

| Surface | Renders body as | Canonical | Status |
|---|---|---|---|
| toastweddings.com | DM Sans (weights 400, 600, 700, 800) | Poppins | Drift. Both the marketing site and the portal ship DM Sans for body. This brand canonical reasserts Poppins. **Zach 2026-12-14: convert the website body, menus and footer to Poppins** (no DM Sans exception). Done in the child theme's `child.css`. |
| toast-portal | DM Sans (inherited from host) | Poppins | Same drift as above. |

The drift is documented here so it stays visible. Surfaces are expected to converge on Poppins as they migrate.

### 3.4 Fallback stacks

```css
font-family: "Fraunces", Georgia, "Times New Roman", serif;     /* display */
font-family: "Poppins", system-ui, -apple-system, "Segoe UI",
             Roboto, sans-serif;                                /* body */
```

Lexend Deca, Times, and DM Sans are NOT canonical fallbacks. Do not list them.

---

### 3.5 Monospace (Zach 2026-12-14)

No brand monospace font. IDs, codes and figures in tables in internal tools use the system stack, with no web font to load:

```css
font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
```

Labels, headings and body text never use it.

---

## 4. Spacing

The 2024 brand guide does not specify a numeric spacing scale; the live marketing site does not declare a unified scale either (values appear case-by-case per § "Spacing Observations" in `reference/brand-reference.md`). **Recommended scale for Toast surfaces** (derived for the portal token layer, available for adoption elsewhere):

| Token | Value | Use |
|---|---|---|
| `--space-1` | 4px | Tight inline spacing |
| `--space-2` | 8px | Small gaps |
| `--space-3` | 12px | Default component padding |
| `--space-4` | 16px | Card padding |
| `--space-5` | 24px | Section spacing |
| `--space-6` | 32px | Large section spacing |
| `--space-7` | 48px | Hero / major section spacing |
| `--space-8` | 64px | Page-level spacing |

**Status:** this scale is recommended, not canonical. The brand guide is silent on a numeric scale, so this is operator-flagged as a gap. If a definitive scale needs to be canonized, it should be added to this section and ratified before propagation.

### 4.1 Border radius

Observed across the live marketing site: 50px (pill — all CTA buttons), 10px (photo cards, pricing cards), 20px (content cards), 3px (form inputs). Recommended canonical scale for Toast surfaces:

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 3-4px | Form inputs |
| `--radius-md` | 6-8px | Small components |
| `--radius-lg` | 10-12px | Cards |
| `--radius-xl` | 16-20px | Modals, large containers |
| `--radius-pill` | 50px / 9999px | CTA buttons, chips |

**Status:** not in the brand guide. Recommended, operator-flagged as a canonicalization gap.

### 4.2 Shadows

Observed values are soft, low-opacity: `rgba(0,0,0,0.05)` through `rgba(0,0,0,0.15)` at small offsets (4-8px y, 10-18px blur). No hard shadows, no neon glows, no insets.

Recommended scale:

```css
--shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 10px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 8px 25px rgba(0, 0, 0, 0.1);
```

**Status:** canonical (Zach 2026-12-14, decision 6c). Every surface uses these three sizes and no others. Modal and pop-up backdrops use `--overlay` (§2.8).

### 4.3 Stacking (Zach 2026-11-21)

Cards, notes and button rows that sit on top of each other always have 24px (`--space-5`) between them. Set it as a `gap` on their container (`display:flex; flex-direction:column; gap:24px`), never as each element's own margin, so nothing can end up touching when an element is shown, hidden or reordered. A button row never touches a card. Inside a card, rows use 12-16px (`--space-3` to `--space-4`).

Why: the scale above had sizes but no rule for stacking, so each new page picked its own gap or none, and boxes and buttons kept rendering edge to edge.

---

## 5. Logos

The four approved logo files live in `logos/`. These are the only Toast logo assets that may be deployed on a Toast surface. Any other logo file (including the 100+ historical variants catalogued in `reference/logo-inventory.md`) is NOT approved for current use.

### 5.1 The approved set

| File | Format | Native dims | Role | Canonical use |
|---|---|---|---|---|
| `Toast_Logo_Reduced_Amethyst.svg` | SVG, 4.9 KB | vector | **Primary wordmark.** SVG, sharper at any density. | Site header, footer, portal nav, email header, any wordmark placement on light or warm-white surfaces. |
| `Toast_Logo_Reduced_Black.svg` | SVG, 4.9 KB | vector | **Wordmark, black variant.** | Use when context requires neutral high-contrast wordmark (e.g., monochrome print pieces, light-on-dark inversions where amethyst contrast is insufficient). |
| `Toast_Logo_Reduced_Amethyst.png` | PNG, 26 KB | 960 x 383 | **Wordmark fallback.** | Use only when SVG is not supported. The live marketing site currently uses this PNG; it should migrate to the SVG. |
| `Toast_Logo_Circle_Amethyst_Pastel.png` | PNG, 73 KB | square | **Favicon / circular avatar.** | Browser tab favicon, social-media avatar circles, app-icon analogs. Matches the favicon currently live on toastweddings.com. PNG only; no SVG version exists in any historical batch. |

### 5.2 Logo usage rules

- **Color contexts.** Use the Amethyst SVG on white (`#FFFFFF`), warm white (`#F5F3EF`), and pastel violet (`#E6E1E7`) surfaces. Use the Black SVG when neutral high-contrast is needed (e.g., print). Do not recolor a logo file to match a section; pick the variant that matches the brand color rule.
- **Minimum height.** The reduced wordmark renders at 48px in the live marketing site header. Do not place below 32px (legibility floor for the cursive script).
- **Clear space.** Maintain padding of at least one cap-height of the wordmark on all sides. No text, image, or other logo within that envelope.
- **No effects.** No drop shadow, no outline, no gradient, no rotation beyond 90° increments (and 90° increments only for vertical orientations in narrow layouts; default is horizontal). No animations applied to the wordmark itself.
- **No monograms.** "T" alone is not a Toast mark. Do not abbreviate, initial, or letterform-substitute the wordmark.

### 5.3 Logos NOT approved (exclusions)

- **Toast_Icon_*.svg** (the bare circular mark with no wordmark). Not approved. The wordmark is the brand expression; the bare icon is not. If a tighter mark is needed for a tight-space application (favicon excluded — the circle PNG covers that), escalate to brand owner before adopting.
- **Toast_AltLogo_\*** (alternate composition). Not approved for current use.
- **Toast_Logo_FullAsset 31/32/33.svg** (multi-color full lockup compositions). Not approved without brand owner sign-off — these are display compositions, not utility wordmarks.
- **All 2023 legacy "CleanLogo / FINAL / NEWEST" PSDs.** Deprecated pre-rebrand. Not approved.
- **The Feb 2025 generic-color batch** (`Toast_FullLogo_Purple.png`, `Toast_ReducedLogo_Orange.png`, etc.). Naming diverges from the canonical brand color names. Not approved; status flagged in `reference/logo-inventory.md` § 6 item 1.

A full historical inventory of every Toast logo file in Drive (approved and deprecated) is in `reference/logo-inventory.md`. That document is descriptive (what exists), not prescriptive (what may be used). The approved set in this section §5.1 is the prescription.

### 5.4 Source files

No `.ai`, `.eps`, `.sketch`, or `.fig` source files for the May 2024 wordmark logo set exist in Drive. The SVGs in `logos/` are the canonical editable form. Edits at the SVG level are the approved edit path; deeper source-file edits would require retrieving source files from the original contractor (Abigail Rappaport, May 2024). This is flagged as a structural gap in `reference/logo-inventory.md` § 6 item 6.

---

## 6. Components — Reference Element Styles

These are reference specifications extracted from the live marketing site for the most-used surface elements. They define what each element looks like on a canonical Toast surface. Derivatives (portal, sidebar, email) should match these specs unless they have a documented reason to diverge.

### 6.1 Primary CTA button (orange, pill)

```
background:     #D35431               /* Lennon */
color:          #FFFFFF
border-radius:  50px                   /* pill */
padding:        15px 25px
font-family:    Poppins
font-size:      14px
font-weight:    800
letter-spacing: 1px
text-transform: none
border:         none
box-shadow:     none
hover:          background #B8623D
```

Use: the single highest-emphasis action on a view (book a call, submit a quote, sign).

### 6.2 Secondary CTA button (amethyst, pill)

```
background:     #76708E               /* Amethyst */
color:          #FFFFFF
border-radius:  50px                   /* pill */
padding:        15px 25px
font-family:    Poppins
font-size:      16px
font-weight:    600
border:         none
hover:          background #63547C
```

Use: subordinate actions ("Get custom package", "Subscribe", "Learn more"). Never compete visually with the primary CTA on the same view.

### 6.3 Inverted CTA (white surface, orange text)

```
background:     #FFFFFF
color:          #D35431               /* Lennon */
border-radius:  50px
padding:        15px 25px
font-family:    Poppins
font-size:      16px
font-weight:    600
border:         none
```

Use: hero overlays and image backgrounds where solid orange would be visually heavy.

### 6.4 Brand-themed form input

```
background:     transparent
color:          #555555
border:         1px solid #63547C      /* amethyst-darker */
border-radius:  3px
padding:        12px 8px
font-family:    Poppins
font-size:      16px
height:         48px
focus:          border-color #D35431
```

The HubSpot stock form-widget defaults (cool light-blue input bg, generic grey border) are NOT brand. Re-theme HubSpot form widgets to match this spec.

### 6.5 Pricing / content card

```
background:     #FFFFFF
border-radius:  10px
box-shadow:     0 0 18px rgba(0, 0, 0, 0.1)   /* centered glow */
border:         none
padding:        18px 15px
```

### 6.6 Default text link

```
color:          #76708E               /* Amethyst */
font-family:    Poppins
text-decoration: none
font-weight:    400 (or 600 emphasized)
hover:          text-decoration underline
```

Links are amethyst on every surface per §1.3. Do not recolor.

---

## 7. Voice (cross-reference)

Visual identity (this document) and verbal identity (brand voice) are separate but paired. Verbal identity rules — tone, vocabulary, allowed and forbidden phrasing for client-facing copy — live in the Toast AI agent stack at `company/skills/brand-voice.md` (a separate repository). The visual rules in this document do not duplicate the voice rules.

Two voice rules surface here because they have a typographic / character-level expression and are commonly violated by AI-generated content:

- **No em dashes or en dashes in customer-facing copy** (per §1.5).
- **No emojis in client-facing communication** (per §1.6).

Both are reasserted here for surfaces that produce typography but do not consume the voice skill (e.g., quote prose, email headers, button microcopy).

---

## 8. Reference Files

- `tokens/tokens.css` — **the clean token file (Zach 2026-12-14, decision 4)**: only the brand variables (§2-§4, dark §2.6, chart §2.7, overlay §2.8), no component rules. New consumers read this file. The variable names match `brand-tokens.css`'s `:root` block, so moving a consumer over is a path change.
- `tokens/brand-tokens.css` — the older toast-portal stylesheet whose first `:root` block holds the tokens (vendored byte-for-byte by toast-ai-ops `src/brand/brand-tokens.css`). Kept until every consumer reads `tokens/tokens.css`; its `:root` values must stay equal to `tokens/tokens.css`. The design-token CSS that codifies §2 colors and §3 typography for direct CSS consumption. Includes derived state values (hover, active, soft) and semantic status tokens.
- `reference/brand-reference.md` — extracted documentation of the live marketing site (what actually ships on toastweddings.com today). Descriptive, not prescriptive. Useful as a reality check against this DESIGN.md spec.
- `reference/brand-guide-cross-check.md` — cross-check between the 2024 canonical brand guide PDF and the live marketing site / portal. Documents every drift that motivated §2.5 and §3.3 above.
- `reference/logo-inventory.md` — historical inventory of every Toast logo file in Drive. Descriptive, not prescriptive. The four approved logos in §5.1 are the prescription.

---

## 9. Operator-Flagged Gaps

These are values that the current Toast brand canonical does not yet specify. They are surfaced here, not invented, because the rule against fabrication takes priority over the rule against gaps.

1. **Numeric spacing scale (§4).** The 2024 brand guide is silent. The live marketing site does not declare a unified scale. A recommended scale is included in §4 but is not canonical until ratified.
2. **Border-radius scale (§4.1).** Same gap as spacing. A recommendation is included but not canonical.
3. **Shadow elevation scale (§4.2).** Resolved 2026-12-14: ratified (Zach, decision 6c).
4. **Heading scale (§3.2) numeric tokens.** Observed values from the marketing site are listed as ranges; a definitive token set (e.g., `--font-size-h1 = 96px`) is not specified.
5. **`#ECE1DD` peach-pink accent panel.** Resolved 2026-12-14: retired (Zach, decision 8); replaced by Pastel Violet `#E6E1E7`.
6. **Source design files for the May 2024 wordmark set.** No `.ai` / `.fig` / `.sketch` masters in Drive (per §5.4). Editing at the SVG level is the only available path. Action item: retrieve source files from the original contractor or accept the SVG-level edit path going forward.
7. **Voice file location.** Verbal-identity rules live in a separate repository (Toast AI agent stack, `company/skills/brand-voice.md`). Whether to mirror them into this repo for self-contained brand consumption is an open decision.

Resolving these gaps is follow-on work. They are not blockers for current use of the canonical.
