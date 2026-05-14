# 2024 Brand Style Guide — Cross-Check Addendum

**Drafted:** 2026-05-13
**Companion to:** `brand-reference-extracted.md`, `portal-modernization-proposal.md`
**Purpose:** Cross-check the live-site extraction against the canonical 2024 brand identity document discovered in Google Drive. The two prior deliverables are unchanged — this addendum reports what the brand guide says, where the live site and portal agree, and where they have drifted.

---

## 1. Source

**File:** `Toast_BrandStyleGuide.pdf` (and reduced variant `Toast_BrandStyleGuide_Reduced.pdf`)
**Author:** abigail.rappaport@gmail.com
**Created:** 2024-05-14
**Location:** Google Drive → "Toast_Brand Assets_2024" → "Brand Assets" → (folder containing brand guide PDF)
**File ID:** `1maGps-vQSnjai_XntMP2YGOXzBaJpbZz` (full, 5 MB) / `1maR9Cahe8jPP8kIcNhudRoNmm-vGR9MP` (reduced, 463 KB)

The brand guide is the canonical 2024 visual identity reference for Toast. The PDF is heavily visual (Visual Language imagery, sticker designs, alt-logo variants) and the text-extractable portion is the typography + color palette specification quoted below.

The companion 2023 document (`Toast Brand Strategy (1).pdf`) is brand voice / persona / target only — no visual identity. That document is upstream context but does not address the visual question this extraction is answering, so it is not cross-checked here.

---

## 2. Canonical 2024 brand specification (verbatim)

### Typography

| Role | Specification |
|---|---|
| Heading | **Fraunces Light** |
| Body Copy | **Poppins Regular** |

### Color palette

| Brand name | Hex | rgb() |
|---|---|---|
| **Amethyst** | `#76708E` | `rgb(118, 112, 142)` |
| **Delilac** | `#C0BBE0` | `rgb(192, 187, 224)` |
| **Pastel Violet** | `#E6E1E7` | `rgb(230, 225, 231)` |
| **Lennon** | `#D35431` | `rgb(211, 84, 49)` |
| **White** | `#F5F3EF` | `rgb(245, 243, 239)` |
| **Black** | `#231D1F` | `rgb(35, 29, 31)` |

### Tagline (verbatim)

> "Remember your day the way you want to"

(Matches the h1 on the marketing home page exactly: "Remember Your Day The Way You Want To.")

---

## 3. Confirmations — brand guide ↔ marketing site ↔ portal alignment

These are the canonical brand values that the marketing site and portal apply correctly. Treat these as locked in any future token system.

| Token | Brand-guide name | Hex | Marketing site uses? | Portal uses? | Verdict |
|---|---|---|---|---|---|
| Primary brand | **Lennon** | `#D35431` | Yes — every primary CTA across all 7 pages | Yes — but as `#D25431` (1-digit rounding drift on R channel) | **Confirmed.** Portal should reconcile to `#D35431`. |
| Secondary brand | **Amethyst** | `#76708E` | Yes — secondary CTAs, links, wordmark logo color | Yes — exact match | **Confirmed.** No drift. |
| Soft accent surface | **Pastel Violet** | `#E6E1E7` | Yes — top utility bar, hero accent, FAQ section bg | Yes — exact match (6 uses in styles.css) | **Confirmed.** No drift. |
| Warm white surface | **White** | `#F5F3EF` | Yes — section background on home, about (plus `#F4F3EF` as a 1-digit variant) | No — portal uses cool greys (`#F5F5F5`, `#F7F7F7`, `#FAFAFA`) instead | **Portal drift.** Reconcile portal's surface-sunken to the brand-canonical `#F5F3EF`. The modernization proposal already moves portal toward warm beige (`#F7F5F1`); recommend updating that to exactly `#F5F3EF` to match the brand guide. |
| Heading font | **Fraunces Light** (weight 300) | — | Yes — every heading on every page at weight 300 | Yes — when Fraunces is loaded by the host page | **Confirmed.** Weight 300 is canonical; no other Fraunces weights are in scope. |
| Tagline | "Remember your day the way you want to" | — | Yes — h1 on home page | n/a (portal is not marketing) | **Confirmed.** |

---

## 4. Drifts discovered by the cross-check

These are places where the live site or portal departs from the 2024 canonical. Each row needs an operator decision: keep the drift (and update the brand guide), or correct toward canonical.

### 4.1 Body font — Poppins canonical, both surfaces ship DM Sans

| Surface | Renders | Status |
|---|---|---|
| Brand guide canonical | **Poppins Regular** | — |
| toastweddings.com | **DM Sans** (weights 400, 600, 700, 800) | Drift |
| toast-portal | **DM Sans** (loaded by host HubSpot CMS page) | Drift |

**Significance:** the most material finding of the cross-check. Both the marketing site and the portal use DM Sans for body copy, not Poppins. The marketing site has been live with DM Sans since at least the time of the extraction; either the brand-guide font was never implemented, or DM Sans was a deliberate post-guide swap that was never reflected back into the guide.

**Operator decision needed before the modernization proposal can lock typography tokens:**
- **(a) Update the brand guide.** DM Sans is the de facto canonical, ratify it.
- **(b) Correct both surfaces to Poppins.** Add `Poppins` `@font-face` loading to the HubSpot CMS host page; portal inherits.
- **(c) Hybrid.** Keep DM Sans for product UI density (portal); use Poppins on long-form marketing pages.

The modernization proposal currently writes `--tp-font-body` as `"DM Sans"`. If the decision is (b) or (c), that token value changes.

### 4.2 "Black" — canonical `#231D1F`, both surfaces use other values

| Surface | "Black"-role color | Status |
|---|---|---|
| Brand guide canonical | `#231D1F` (warm dark, rgb 35,29,31) | — |
| toastweddings.com — headings | `#382E3B` (rgb 56,46,59) | Drift — different value entirely |
| toastweddings.com — body inherited | `#000000` (pure black) | Drift — pure black is not in the palette |
| toast-portal | `#382E3B` (4 uses in styles.css) | Drift — matches the marketing-site drift, not the brand guide |

**Significance:** the heading dark color I documented as canonical in `brand-reference-extracted.md` § 3.2 (`#382E3B`) is in fact a marketing-site drift. The 2024 brand-canonical "Black" is `#231D1F`, a darker, warmer near-black with a hint of red. The portal inherited the marketing-site drift. Neither surface uses `#231D1F`.

This is a quieter drift than the font issue, because `#382E3B` and `#231D1F` are both warm dark colors and read similarly in most contexts. But for full brand fidelity, they are different.

**Operator decision needed:**
- **(a) Ratify `#382E3B`.** Both heading and body high-emphasis converge on the live-site value; update the brand guide to match. This is the path of least resistance.
- **(b) Correct to `#231D1F`.** Update marketing site and portal to the canonical Black. Requires CSS work on both.

The modernization proposal currently writes `--tp-color-text-primary` as `#382E3B`. If the decision is (b), that token value changes.

### 4.3 "Delilac" — canonical brand color, not used on either surface (sampled)

| Brand name | Hex | Marketing site uses? | Portal uses? |
|---|---|---|---|
| **Delilac** | `#C0BBE0` (rgb 192,187,224 — light lavender) | Not found on any of 7 sampled pages | Not found in styles.css |

**Possible explanations:** (a) Delilac may live on marketing pages I didn't sample (project galleries, individual blog posts, the "our work" landing pages) or in brand-sticker / merch contexts only; (b) it may have been specified in the 2024 guide but never adopted into production; (c) it may be reserved for one-off campaign moments.

**Significance for the modernization proposal:** Delilac is a fifth potential surface/accent token that the proposal does not currently include. Two paths:
- **(a) Add `--tp-color-brand-tertiary` = `#C0BBE0`** to the portal token set as a reserved-use accent, available for future use even if portal doesn't deploy it day-one.
- **(b) Omit** until confirmed in use somewhere.

### 4.4 Marketing-site palette additions not in the brand guide

The marketing site uses these colors that are NOT in the 2024 brand palette. They are marketing-site additions (or HubSpot module defaults) that have grown the de facto palette.

| Value | Marketing use | Verdict |
|---|---|---|
| `#ECE1DD` (rgb 236,225,221, peach-pink) | Home page accent panel | Marketing addition — not in brand guide. The modernization proposal includes this as `--tp-color-surface-accent-warm`; reconsider whether to keep it in the portal token set given it is not canonical. |
| `#63547C` (rgb 99,84,124, darker amethyst) | Themed form input border | Marketing addition. Reads as a "darker shade of Amethyst" — defensible as a derived value but not separately named in the brand guide. The proposal uses it as `--tp-color-brand-secondary-hover` and `--tp-color-border-brand`; that derivation is reasonable. |
| `#666666`, `#444444`, `#333333` | Body and secondary text | Not in brand guide. Brand guide implicitly assumes "Black" `#231D1F` for text. These greys are marketing-site additions. |
| `#8168AA` (brighter purple on /pricing) | One element on /pricing | Confirmed non-canonical — likely HubSpot pricing-module default. Already flagged in brand reference § 3.5 and excluded from proposal. |
| `#00A4BD` (cyan on /pricing) | One element on /pricing | Confirmed non-canonical — HubSpot default. Already excluded. |

### 4.5 Portal-only color drifts (no marketing-site OR brand-guide source)

The portal has these colors in `styles.css` that have no match anywhere — neither on the marketing site nor in the 2024 brand guide:

| Portal value | Likely intent | Verdict |
|---|---|---|
| `#D97A4F` (4 uses) | Lighter orange | Portal-only invention. Confirmed drift. Recommendation in modernization proposal Open Question #1 stands: eliminate. |
| `#B8623D` (1 use) | Darker orange hover | Portal-only. Could be retained as `--tp-color-brand-primary-hover` since it is a defensible darker shade of Lennon. |
| `#FEF0E8` (1 use) | Soft orange tint | Portal-only. Could be retained as `--tp-color-brand-primary-soft`. |
| `#F0EDF1` (1 use) | Soft purple tint | Portal-only. Possibly an unintentional substitute for `Pastel Violet #E6E1E7`. Reconcile to `#E6E1E7`. |

---

## 5. Logo and asset assets discovered in Drive (not previously inventoried)

The Drive folder structure also reveals brand assets the extraction did not find via the marketing site:

### 5.1 SVG wordmark (answers Open Question #6 in the modernization proposal)

| File | Format | Size | Drive ID |
|---|---|---|---|
| `Toast_Logo_Reduced_Amethyst.svg` | SVG | 4,991 bytes | `1mH3a3kDDhdeM5kYqoZl1Uv7bGb6AU-qM` |

The SVG version of the wordmark logo exists in Drive but is not referenced on toastweddings.com (the site loads the PNG). Open Question #6 in `portal-modernization-proposal.md` ("is an SVG version of the wordmark available?") is now answered: **yes**, and the portal can adopt the SVG for sharper rendering at any density.

### 5.2 Alternate logo variants (color-specific)

| File | Drive ID |
|---|---|
| `Toast_AltLogo_Amethyst.svg` | `1mUunD1HKBY0I8pYqZP5axEeHb3jGuj1V` |
| `Toast_AltLogo_Lennon.svg` | `1mV6vfpfxH7ivffR2bogsGDhxE6VA8V9n` |
| `Toast_AltLogo_PastelViolet.svg` | `1mVtF2g_eYnzcYBTu0_UZv4NKTX3LSLjd` |

### 5.3 Brand icon (compact mark for tight spaces)

| File | Drive ID |
|---|---|
| `Toast_Icon_Amethyst.svg` | `1m27siZiamozQpUr-vGDI0AXK71w7Pktw` |
| `Toast_Icon_Lennon.svg` | `1m6zb64JGksF4vzqeduqhtFhD45CjOgGP` |
| `Toast_Icon_Delilac.svg` | `1m3w9Kh0dnlrUGY2AvWzo56DpT5jYCNGs` |
| `Toast_Icon_PastelViolet.svg` | `1m31M_Mcl-p60fuKLox5OslMbzeMEwtiQ` |

These are 842-byte SVGs — small enough to inline. Could power a portal favicon system that matches brand color contexts (e.g., the favicon could be the Icon at the page's primary brand color).

### 5.4 Brand stickers (decorative; campaign assets)

Brand stickers exist in 4 color variants (Amethyst, Lennon, Delilac, PastelViolet), 3 sticker designs each, as both SVG and PNG. These are campaign/swag assets, not direct portal candidates, but document the canonical 4-color system in use.

---

## 6. Updated answers to modernization-proposal Open Questions

Of the 7 open questions in `portal-modernization-proposal.md` § 9, the cross-check resolves or sharpens these:

| # | Open question | Cross-check resolution |
|---|---|---|
| 1 | Lighter orange `#D97A4F` — eliminate, adopt, or re-derive? | **Eliminate.** Not in brand guide. Not on marketing site. Pure portal drift. (Modernization-proposal recommendation already aligned; the brand guide confirms.) |
| 3 | Fraunces weight policy | **Lock to weight 300 ("Fraunces Light").** Brand guide is explicit. Any other Fraunces weight is drift. |
| 6 | Is an SVG version of the wordmark available? | **Yes** — `Toast_Logo_Reduced_Amethyst.svg` in Drive. Portal can adopt for sharper rendering. |
| 7 | Include `--tp-color-surface-accent-warm` (`#ECE1DD`)? | **Reconsider.** Not in brand guide; marketing-site addition. Safer to omit from portal tokens until ratified. |

The cross-check also raises **new** decisions that were not in the original Open Questions list:

| New # | Question |
|---|---|
| 8 | **Body font:** ratify DM Sans (current de facto) or correct to Poppins (brand-guide canonical)? See § 4.1. Resolution determines `--tp-font-body` value. |
| 9 | **Text-primary color:** ratify `#382E3B` (current de facto on both surfaces) or correct to `#231D1F` (brand-guide canonical)? See § 4.2. Resolution determines `--tp-color-text-primary` value. |
| 10 | **Delilac `#C0BBE0`:** add to portal tokens as `--tp-color-brand-tertiary` (canonical brand color, available for use) or omit (not currently used anywhere)? See § 4.3. |
| 11 | **Marketing-site additions** (`#ECE1DD`, `#63547C`, body greys) — ratify into the brand guide as the de facto Toast palette, or correct the marketing site back to brand-guide canonical? Distinct from Q11 because it's a "what is canonical" decision, not a portal-tokens decision. |

---

## 7. Recommendation

Hold all decisions pending the feature-pages review the operator already flagged. When the revision pass begins, suggest opening it by deciding § 4.1 (body font: DM Sans vs Poppins) and § 4.2 (text-primary: `#382E3B` vs `#231D1F`) **first**. Those two decisions cascade through every other token and dictate whether the portal modernization aligns to the brand guide, to the marketing-site drift, or to a deliberate hybrid.

Until those are decided, the modernization proposal's token values are accurate to the *current live state* of the portal and marketing site, but are not yet guaranteed to align with the canonical 2024 brand identity.

---

*This addendum was generated as a cross-check, not a revision. `brand-reference-extracted.md` and `portal-modernization-proposal.md` are unchanged.*
