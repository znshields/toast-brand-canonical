# Toast Brand Reference — Extracted from toastweddings.com

**Extracted:** 2026-05-13
**Method:** Chrome DevTools MCP, computed-style sampling (`getComputedStyle`) on the live rendered DOM
**Scope:** Canonical brand reference. Describes what the marketing site IS. No design opinions, no proposals. The modernization proposal is in `portal-modernization-proposal.md` (companion document).

---

## 1. Extraction Summary

### Pages sampled

| URL | Page | Status |
|---|---|---|
| https://toastweddings.com/ | Home | ok |
| https://toastweddings.com/this-is-toast | About | ok |
| https://toastweddings.com/our-services | Services | ok |
| https://toastweddings.com/pricing | Pricing | ok |
| https://toastweddings.com/blog | Blog | ok |
| https://toastweddings.com/contact | Contact | ok |
| https://toastweddings.com/faqs | FAQs | ok |

All seven primary-nav pages sampled successfully. No navigation failures.

### Method notes

- Computed styles only. `getComputedStyle()` on visible elements. Declared stylesheet rules were not inspected. This matches the operator's directive ("Webflow-style marketing sites declare 5-10x more CSS than is actually applied").
- Per-page extraction script: visible-element first-match for headings/paragraphs, deduped scans for buttons / cards / inputs / colors / fonts / radii / shadows.
- Color values reported in `rgb(...)` from `getComputedStyle` and converted to hex below.

### CSS framework signals

- **CMS generator:** HubSpot (`<meta name="generator" content="HubSpot">` confirmed).
- **CSS framework:** Bootstrap-style class names present (`col-sm`, `col-md-N`, `row`, `container-fluid`).
- The site is HubSpot CMS, not Webflow. (An automated `w-`-class heuristic flagged Webflow; manual inspection of the body classes and generator meta refuted this — HubSpot Custom Themes commonly emit similar class prefixes.)

### Caveats

- **HubSpot widget defaults bleed through.** Some form pages render with HubSpot's default form-field styling (light-blue input bg, generic gray border) rather than the site theme. Flagged in § 9 reconciliation.
- **Pricing page contains a couple of accent colors that do not appear elsewhere** (a brighter purple, a teal). These are likely HubSpot CMS module defaults that were not re-themed. Flagged as open questions, not adopted as brand colors.

---

## 2. Logo Inventory

Downloaded to `/tmp/toast-brand-extraction/logos/` (reference only — do NOT commit per session constraints).

| Filename | Source URL | Format | Native dims | File size | Used on site |
|---|---|---|---|---|---|
| `Toast_Logo_Reduced_Amethyst.png` | `https://toastweddings.com/hubfs/Toast%20-%20Revamp%202024/Toast_Logo_Reduced_Amethyst.png` | PNG | 960 x 383 (rendered 120 x 48 in header) | 19 KB | Header (all pages) AND footer (all pages) |
| `Toast_Logo_Circle_Amethyst_Pastel.png` | `https://toastweddings.com/hubfs/Toast_Logo_Circle_Amethyst+Pastel.png` | PNG | (favicon) | 73 KB | Favicon (`<link rel="shortcut icon">`) |

**Observations:**
- Filename token "Amethyst" indicates the logo's primary color is the brand amethyst (`#76708E`), not the orange. The Toast wordmark on the site is purple, not orange. The orange is reserved for primary CTAs.
- "Reduced" in the header/footer logo filename suggests there may be a fuller variant on the file server; not surfaced on any of the seven pages sampled.
- Both files are PNG. No SVG version of the wordmark logo is publicly referenced. No `Toast_Logo*.svg` was found in any sampled page.
- Inline SVGs on the pages are HubSpot CMS dev-tool icons (sprocket, edit, view-details, etc.), not brand assets.
- One non-logo asset called `Untitled design.svg` (an "awards collage" image) was found but is a content image, not a logo.

---

## 3. Color Palette

All values are taken from the deduplicated computed-style sample across all seven pages. Counts are illustrative (relative frequency), not exhaustive.

### 3.1 Brand colors

| Hex | rgb() | Where observed | Notes |
|---|---|---|---|
| `#D35431` | `rgb(211, 84, 49)` | Primary CTAs on every page (Home, About, Services, Pricing, Blog, Contact, FAQs) | **Canonical Toast orange.** Applied to "Book a call" buttons and orange accents. |
| `#D25431` | `rgb(210, 84, 49)` | One section background (`div.row` on homepage) | One-digit variant of `#D35431` (R: 210 vs 211). Visually identical. The portal currently uses this value as its primary orange. |
| `#76708E` | `rgb(118, 112, 142)` | Secondary CTAs ("Get custom package", "Subscribe"), text links, accordion title underline | **Canonical Toast amethyst.** Used heavily on text links and as the secondary button color. This is the wordmark color in the logo filename. |
| `#63547C` | `rgb(99, 84, 124)` | Form input border (brand-themed forms on home/about/pricing) | Darker amethyst variant, used as input border. |

### 3.2 Text colors

| Hex | rgb() | Use |
|---|---|---|
| `#382E3B` | `rgb(56, 46, 59)` | Heading color (h1, h2, h3 on every page). Dominant heading dark. |
| `#382D3B` | `rgb(56, 45, 59)` | One-digit variant of `#382E3B` on the About page. Visually identical. |
| `#666666` | `rgb(102, 102, 102)` | Body text grey, nav-item link, secondary copy. |
| `#444444` | `rgb(68, 68, 68)` | Tertiary text grey on a handful of `<a>` elements. |
| `#333333` | `rgb(51, 51, 51)` | Minor; appears on About. |
| `#676565` | `rgb(103, 101, 101)` | Drag handle and minor UI. |
| `#000000` | black | High frequency but mostly inherited from `<body>`; not actively designed as a foreground color. |
| `#FFFFFF` | white | Used on dark/colored backgrounds and on inverted button. |

### 3.3 Background / surface colors

| Hex | rgb() | Where observed |
|---|---|---|
| `#E6E1E7` | `rgb(230, 225, 231)` | Top utility bar, hero accent on home, FAQ accordion section background. **Most-used non-white surface.** |
| `#F5F3EF` | `rgb(245, 243, 239)` | Warm off-white section background on home/about. |
| `#F4F3EF` | `rgb(244, 243, 239)` | One-digit variant of `#F5F3EF` on About and Blog. Visually identical. |
| `#ECE1DD` | `rgb(236, 225, 221)` | Peach-pink accent panel on home. |
| `#FFFFFF` | white | Pure white surface (cards, sections). |
| `#141414` | `rgb(20, 20, 20)` | HubSpot dev-tools button (not brand). |

### 3.4 Border colors

| Hex | rgb() | Use |
|---|---|---|
| `#FFFFFF` | white | Photo card frame (5px) — overlap/collage effect on home hero. |
| `#63547C` | `rgb(99, 84, 124)` | Brand-themed form input border (see 3.1). |
| `#CCCCCC` | `rgb(204, 204, 204)` | `<hr>` separator. |
| `#EEEEEE` | `rgb(238, 238, 238)` | `<li>` border in nav menu items. |

### 3.5 Pricing-page accent colors (provenance unclear)

| Hex | rgb() | Where observed | Status |
|---|---|---|---|
| `#8168AA` | `rgb(129, 104, 170)` | One element on /pricing | Brighter purple than brand amethyst. Not on any other page. **Provenance:** likely HubSpot pricing module default. **Recommendation:** treat as non-canonical until confirmed. |
| `#00A4BD` | `rgb(0, 164, 189)` | One element on /pricing | Cyan/teal. Inconsistent with the warm brand palette (orange + amethyst + warm beiges). **Recommendation:** treat as non-canonical; almost certainly a HubSpot CMS module default. |

### 3.6 HubSpot form-widget defaults (not Toast brand)

The /contact form renders with HubSpot's default form styling (un-themed). The following colors come from the HubSpot widget, not the Toast theme:

| Hex | rgb() | Use |
|---|---|---|
| `#F5F8FA` | `rgb(245, 248, 250)` | HubSpot default text-input background. |
| `#212D3A` | `rgb(33, 45, 58)` | HubSpot default input text color. |
| `#4D4D4D` | `rgb(77, 77, 77)` | HubSpot default input border. |
| `#253342` | `rgb(37, 51, 66)` | HubSpot default form-label color. |

These are HubSpot stock, not part of Toast's brand. The smaller newsletter-signup form on the homepage IS themed (brand purple input border, transparent bg) — the /contact full form is not.

### 3.7 Error / non-canonical colors

| Hex | rgb() | Use | Notes |
|---|---|---|---|
| `#FF0000` | red | Single instance on /blog | Likely hover/error state, not a designed brand color. |

---

## 4. Typography

### 4.1 Font families used

| Family | Where used | Weights observed | Sizes observed |
|---|---|---|---|
| `"Fraunces Family"` / `Fraunces` | Headings (h1, h2, h3) across every page | 300, 400 | 14, 24, 28, 30, 32, 36, 37, 38, 50, 60, 72, 80, 82, 90, 96, 102 px |
| `"DM Sans"` | Body text, paragraphs, nav, buttons, form inputs, footer | 400, 600, 700, 800 | 12, 13, 14, 14.4, 16, 18, 19, 20, 20.25, 21.6, 25.2 px (60px on rare display-style nav element) |
| `"Lexend Deca", Helvetica, Arial, sans-serif` | Minor — HubSpot embedded widgets | 300, 400, 600 | 14, 18 px |
| `Times` | Fallback rendered on un-styled elements (footer fine print) | 400 | 18 px |

**Effective brand pair:** Fraunces (display, weight 300) + DM Sans (body, weights 400-800). Lexend Deca and Times are incidental and not part of the deliberate brand pairing.

### 4.2 Heading scale observed

| Element | Observed font-sizes (px) | Page-by-page |
|---|---|---|
| h1 | 80, 90, 96, 102 | 96 (Home), 90 (About), 80 (Pricing), 90 (Blog), 90 (Contact), 102 (FAQs) |
| h2 | 50, 60, 72, 82 | 60 (Home), 82 (About), 72 (Services), 50 (FAQs) |
| h3 | 30 (Home), no h3 sampled elsewhere | — |

Heading weights are uniformly `300` (light) — a deliberate stylistic choice, not a default. Letter-spacing `-2px` on the large h1 (96px on Home, 90px on About), `normal` on smaller headings.

### 4.3 Body text

| Property | Value |
|---|---|
| Family | DM Sans |
| Size | 18px (body baseline) |
| Weight | 400 |
| Line-height | 20.7px on body, 27px on paragraphs |
| Color | `#666666` for paragraphs, `#000000` inherited at body level |

---

## 5. Element Styles (raw computed values)

### 5.1 Primary CTA button ("Book a call" orange)

```
background:    #D35431
color:         #FFFFFF
border-radius: 50px           (pill)
padding:       15px
font-family:   "DM Sans"
font-size:     14px
font-weight:   800
letter-spacing: 1px
text-transform: none
border:        none
box-shadow:    none
```

### 5.2 Secondary CTA button ("Get custom package" amethyst)

```
background:    #76708E
color:         #FFFFFF
border-radius: 50px           (pill)
padding:       15px 25px
font-family:   "DM Sans"
font-size:     16px
font-weight:   600
border:        none
box-shadow:    none
```

### 5.3 Inverted CTA button (white bg, orange text)

```
background:    #FFFFFF
color:         #D35431
border-radius: 50px           (pill)
padding:       15px 25px
font-family:   "DM Sans"
font-size:     16px
font-weight:   600
border:        none
```

### 5.4 Newsletter Subscribe submit

```
background:    #76708E
color:         #FFFFFF
border-radius: 50px
padding:       15px 25px
font-family:   "DM Sans"
font-size:     13px
font-weight:   800
text-transform: uppercase
```

### 5.5 /contact form submit (HubSpot default theme — NOT pill)

```
background:    #76708E
color:         #FFFFFF
border-radius: 6px            (not 50px pill — this is HubSpot widget default)
padding:       12px 36px
font-size:     20.25px
font-weight:   700
text-transform: none
letter-spacing: normal
```

Significance: this is the only non-pill button on the marketing site. It is the HubSpot form widget default that has not been re-themed to match site convention.

### 5.6 Photo card (hero collage on home)

```
background:    transparent
border:        5px solid #FFFFFF
border-radius: 10px
box-shadow:    rgba(0, 0, 0, 0.15) 0px 8px 15px 0px
padding:       0
```

### 5.7 Content card (rich-text container)

```
background:    transparent
border:        none
border-radius: 20px
box-shadow:    rgba(0, 0, 0, 0.1) 0px 4px 10px 0px
padding:       0
```

### 5.8 Pricing card

```
background:    #FFFFFF
border-radius: 10px
box-shadow:    rgba(0, 0, 0, 0.1) 0px 0px 18px 0px     (centered glow, not directional)
border:        none
padding:       18px 15px
```

### 5.9 Brand-themed form input (newsletter signup, pricing apply form)

```
background:    transparent
color:         #666666
border:        1px solid #63547C
border-radius: 3px
padding:       12px 8px
font-family:   "DM Sans"
font-size:     16px
height:        48px
```

### 5.10 HubSpot default form input (/contact)

```
background:    #F5F8FA
color:         #212D3A
border:        1px solid #4D4D4D
border-radius: 3px
padding:       12px 8px
font-family:   "DM Sans"
font-size:     18px
height:        47px
```

### 5.11 Default text link (paragraph link)

```
color:         #76708E
font-family:   "DM Sans"
text-decoration: none
font-weight:   400 (or 600 when emphasized)
```

### 5.12 Footer

```
background:    transparent (renders against page bg / white)
color:         #000000
font-family:   "DM Sans"
font-size:     18px
```

### 5.13 Accordion (FAQs)

```
container bg:        #E6E1E7     (full section background)
title link:          #76708E text underline color
title padding:       15px 25px 15px 15px
shadow / radius:     none on the accordion itself
```

---

## 6. Spacing Observations (informational)

These are observed values; not proposed as tokens. The proposal document defines tokens.

| Element | Observed padding |
|---|---|
| Section padding | `50px 0px`, `50px 0px 100px` |
| Card padding | `18px 15px` (pricing card), `0` (image cards) |
| Button padding | `15px`, `15px 25px`, `12px 14px`, `12px 36px`, `4px 15px` (small Apply button) |
| Input padding | `12px 8px` (both brand-themed and HubSpot-default forms) |
| Accordion title padding | `15px 25px 15px 15px` |
| Header logo dimensions | rendered 120 x 48 |

No consistent spacing scale is in evidence. Values appear case-by-case rather than from a declared scale. This is typical of a HubSpot-themed site assembled from modules with their own internal spacing.

---

## 7. Border Radius Observations

Distinct values observed across all pages, with rough relative frequency from the homepage scan:

| Radius | Approx frequency | Where |
|---|---|---|
| `15px` | 42 | Most-used; misc cards/elements |
| `10px` | 24 | Photo cards, pricing cards |
| `20px` | 17 | Content cards |
| `50px` | 7 | All site-themed CTA buttons (pills) |
| `18px` | 6 | Misc |
| `90px` | (single) | One small "Apply" button on /pricing — unusual outlier |
| `6px` | (single) | HubSpot default Contact submit button |
| `4px`, `3px`, `8px`, `35px` | rare | Various |

**Pattern:** the marketing site does not use a unified radius scale. Buttons are pills (50px). Cards alternate between 10px and 20px without a clear rule. Inputs are 3px. The HubSpot default submit is 6px. This is one of the strongest cases for tokenization in the portal modernization proposal.

---

## 8. Shadow Observations

| Box-shadow | Frequency | Use |
|---|---|---|
| `rgba(0, 0, 0, 0.15) 0px 8px 15px 0px` | 3 | Photo cards on home hero |
| `rgba(0, 0, 0, 0.1) 0px 4px 10px 0px` | 1 | Content card |
| `rgba(0, 0, 0, 0.1) 0px 0px 18px 0px` | 1 | Pricing card (centered glow) |
| `rgba(20, 20, 20, 0.04) 0px 8px 16px 0px` | 1 | HubSpot dev-tool surfaces |
| `rgba(0, 0, 0, 0.2) 0px 1px 3px 0px` | 1 | Minimal/border-replacement |

**Pattern:** soft, low-opacity shadows. No hard shadows, no neon glows, no insets. Generally three to five elevation levels in use without a clear hierarchy.

---

## 9. Reconciliation Notes

### 9.1 Marketing site primary orange vs portal `#d25431` and `#d97a4f`

| Color | Marketing site | Portal | Verdict |
|---|---|---|---|
| Primary orange | `#D35431` (dominant) | `#D25431` (used 6x in styles.css) | **Functionally identical (1-digit R diff).** Portal value is a rounding-difference variant of the marketing canonical. `#D35431` is the canonical value. |
| Lighter orange | NOT FOUND on any sampled page | `#D97A4F` (used 4x in portal styles.css) | **Drift.** The portal's lighter orange does not appear on the marketing site. It is a portal-only invention. |
| Burnt orange | NOT FOUND on any sampled page | `#B8623D` (used 1x in portal styles.css) | **Drift.** Not a marketing-site color. |
| Light orange tint | NOT FOUND on any sampled page | `#FEF0E8` (used 1x in portal styles.css) | **Drift.** Not a marketing-site color. |

**Bottom line:** the portal's primary orange is correct (modulo a 1-digit rounding fix to `#D35431`). The portal's lighter and tint oranges are drift and need a decision in the modernization proposal: either align to a brand-extracted secondary or eliminate.

### 9.2 Marketing site fonts vs portal DM Sans + Fraunces

**Confirm — no drift.** The marketing site uses DM Sans (weights 400-800) + Fraunces (weights 300-400). The portal uses the same pair. Fonts are loaded by the HubSpot CMS page hosting the portal mount target, not by the portal bundle.

Caveat: Fraunces is used on the marketing site at weight `300` exclusively (with one weight-400 inheritance). If the portal ever uses Fraunces at heavier weights (500, 600, 700) it would drift from the marketing voice.

### 9.3 Marketing site neutrals vs portal greys, backgrounds, borders

Portal greys/backgrounds/borders from `~/toast-portal/src/styles.css`:

| Category | Portal value | Match to marketing? | Notes |
|---|---|---|---|
| Heading dark | `#382E3B` | EXACT MATCH | `rgb(56, 46, 59)` on marketing |
| Text grey | `#555` | partial (close to marketing `#666666`) | Portal slightly darker. Marketing uses `#666666` for body. |
| Text grey | `#888` | no exact match | Portal-only. |
| Surface — soft amethyst | `#E6E1E7` | EXACT MATCH | `rgb(230, 225, 231)` on marketing |
| Background — off-white | `#F5F5F5`, `#F7F7F7`, `#FAFAFA`, `#F9F8FA`, `#F0EDF1` | partial | Marketing canonical warm off-white is `#F5F3EF` (warmer / less neutral). Portal trends toward cooler greys. |
| Background — pure white | `#FFF` | match | |
| Border | `#CCC`, `#DDD`, `#EEE`, `#E8E8E8`, `#F0F0F0` | partial | Marketing uses `#CCCCCC` for `<hr>` and `#EEEEEE` for `<li>` borders; no other border tokens. Portal has more border greys than marketing actually uses. |
| Amethyst | `#76708E` | EXACT MATCH | |
| Form-default dark | `#253342` | EXACT MATCH | This is the HubSpot widget default on both surfaces — not a Toast brand color (see § 3.6). |

**Drift summary:**
- Brand foundations match (orange, amethyst, heading dark, soft amethyst surface, fonts).
- Neutrals drift: portal uses cooler/neutral greys; marketing uses slightly warmer beiges (`#F5F3EF`, `#ECE1DD`).
- Portal has more grey/border tokens than the marketing site actually exposes, with more variants per category. Modernization is an opportunity to consolidate.
- Portal has 4 portal-only utility colors with no marketing equivalent: error reds (`#DC2626`, `#D9534F`, `#FEE`, `#FFF5F5`, `#FEF2F2`) and success greens (`#2C8A3A`, `#246E2E`). These are status semantic colors, not brand colors. The marketing site has no equivalent because it has no app state. Keeping them is appropriate; the proposal document will name them as semantic tokens.

---

*End of brand reference. See `portal-modernization-proposal.md` for the proposed semantic token set, modernization aesthetic direction, and divergence log.*
