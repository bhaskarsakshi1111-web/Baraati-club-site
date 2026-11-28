---
name: The Baraati Club
description: Full-service wedding planning for Mumbai and Navi Mumbai, from the first haldi to the last goodbye.
colors:
  porcelain: "#faf9f7"
  porcelain-2: "#f3efea"
  ink: "#231a17"
  ink-soft: "#5c4d47"
  maroon: "#4a0e1c"
  maroon-deep: "#350914"
  on-maroon: "#f3e9dc"
  on-maroon-soft: "#d9c3b8"
  gold: "#c8963e"
  gold-hover: "#d6a64f"
  gold-text: "#8a6420"
  gold-soft: "rgba(200, 150, 62, 0.45)"
  line: "rgba(35, 26, 23, 0.14)"
  line-on-maroon: "rgba(243, 233, 220, 0.18)"
  field: "#ffffff"
  error: "#a3242f"
typography:
  display:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(2.7rem, 1.8rem + 4vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(2.1rem, 1.6rem + 2.2vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(1.6rem, 1.38rem + 1vw, 2.2rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.08
  lede:
    fontFamily: "'Jost Variable', Jost, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)"
    fontWeight: 380
    lineHeight: 1.55
  body:
    fontFamily: "'Jost Variable', Jost, system-ui, sans-serif"
    fontSize: "clamp(1.03rem, 1rem + 0.18vw, 1.13rem)"
    fontWeight: 380
    lineHeight: 1.65
  body-sm:
    fontFamily: "'Jost Variable', Jost, system-ui, sans-serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 380
    lineHeight: 1.6
  label:
    fontFamily: "'Jost Variable', Jost, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.16em"
  numeral:
    fontFamily: "'Jost Variable', Jost, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 300
    letterSpacing: "0.06em"
    fontFeature: "lnum, tnum"
rounded:
  none: "0px"
  arch: "999px 999px 0 0"
  marker: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  section: "clamp(5rem, 10vw, 9rem)"
  container: "1320px"
  button-gap: "0.9rem"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.maroon-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1.75rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-hover}"
    textColor: "{colors.maroon-deep}"
  button-maroon:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.on-maroon}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1.75rem"
    height: "3.25rem"
  button-maroon-hover:
    backgroundColor: "{colors.maroon-deep}"
    textColor: "{colors.on-maroon}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "currentColor"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1.75rem"
    height: "3.25rem"
  link-arrow:
    textColor: "{colors.gold-text}"
    typography: "{typography.label}"
    padding: "0.4rem 0"
  input-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1rem"
    height: "3.25rem"
  chip:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.15rem"
    height: "2.9rem"
  chip-selected:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.on-maroon}"
  mood-tag:
    backgroundColor: "rgba(35, 26, 23, 0.45)"
    textColor: "rgba(255, 255, 255, 0.86)"
    padding: "0.2rem 0.55rem"
  mobile-bar:
    backgroundColor: "{colors.maroon-deep}"
    textColor: "{colors.on-maroon}"
    height: "3.6rem"
---

# Design System: The Baraati Club

## Overview

**Creative North Star: "The Concierge's Ledger"**

The site behaves like a hotel concierge rather than a party flyer: calm, generous and unhurried, with every function of the wedding week set down in writing. Porcelain carries most of every page; kumkum maroon arrives in full-bleed bands, the footer, the mobile menu and the enquiry aside; antique gold is spent sparingly on hairlines, numerals, button fills and the single toran ornament. The craft benchmarks are The Wedding Design Co. and the Taj/Oberoi hotel sites.

Two typefaces do all the work. Marcellus, an inscriptional serif, sets every heading at regular weight. Jost sets body, UI, tracked uppercase labels and every numeral. Structure comes from 1px hairlines and generous section padding, not from cards or shadows. The one curve in the world is the arch, a frame that echoes the scalloped border of the logo. Everything else is square.

Motion is slow and authored. Content rises once on entry, images open upward through their frames, and the toran thread draws itself once. Under reduced motion the whole site is static and fully visible. All stock photography is labelled "Mood", because the agency is new and never presents borrowed images as its own work.

**Key Characteristics:**
- 60/30/10 discipline: porcelain ground, maroon bands, gold accent.
- Marcellus for headings, Jost for everything else, including all numerals.
- Square-cornered controls; the arch is the only shaped silhouette.
- Hairline rules instead of boxes; flat, with no elevation shadows.
- One ornament: the gold toran hairline with three marigold beads.
- Stock imagery always carries a "Mood" tag.
- Slow, one-time reveals; static under reduced motion.

## Colors

A warm porcelain field with a deep kumkum maroon counterweight and an antique-gold accent, drawn from the logo's cream, maroon and marigold.

### Primary
- **Kumkum Maroon** (maroon): the 30%. Full-bleed `section--maroon` bands, the CTA band veil, the mobile menu, the enquiry aside, selected chips, checked checkboxes, the text-selection colour and the hover colour of function names in the index.
- **Deep Kumkum** (maroon-deep): the darkest maroon. Text on gold buttons, the hover state of maroon buttons, the mobile action bar and the CTA band ground.

### Secondary
- **Antique Marigold Gold** (gold): the 10%. Primary button fills, hairline underlines, the toran ornament, the focus outline, small numerals on maroon and link text on maroon. Hover lifts it to gold-hover.
- **Gold Ink** (gold-text): the darkened gold used whenever gold must be read as text on porcelain: arrow links, step numerals, Devanagari subtitles, icons and arrows on light grounds.
- **Gold Thread** (gold-soft): 45% gold, used for resting link underlines and the process-timeline rule.

### Neutral
- **Porcelain** (porcelain): the 60% page ground.
- **Porcelain Tint** (porcelain-2): alternate `section--tint` bands and the empty fill behind arch frames.
- **Ink** (ink): body and heading text on porcelain, warm near-black rather than grey.
- **Soft Ink** (ink-soft): ledes, prose, summaries and breadcrumb text.
- **On-Maroon Cream** and **On-Maroon Soft** (on-maroon, on-maroon-soft): headings and secondary text inside maroon bands.
- **Hairline** and **Hairline on Maroon** (line, line-on-maroon): every row divider, list rule and header border.
- **Field White** (field): input, chip and checkbox grounds, so form controls read as paper on porcelain.
- **Error Vermilion** (error): invalid field borders and error messages only.

### Named Rules
**The 60/30/10 Rule.** Porcelain dominates, maroon arrives in whole bands rather than as decoration, and gold stays at or under about 10% of any screen. Gold is never a section background, except the slim pre-launch notice strip.

**The Gold Ink Rule.** Gold (#c8963e) is a fill, a hairline or text on maroon. Gold text on porcelain always uses gold-text.

## Typography

**Display Font:** Marcellus (with Times New Roman, serif)
**Body Font:** Jost Variable (with Jost, system-ui, sans-serif)

**Character:** Marcellus brings a carved, inscriptional calm to every heading at a single regular weight. Jost is geometric and quiet, and carries body copy, tracked uppercase UI and figures.

### Hierarchy
- **Display** (400, step-4: 2.7rem to 5.25rem, 1.02, -0.02em): the hero headline and page titles, left-aligned, max about 11 to 14em, balanced wrap.
- **Headline** (400, step-3: 2.1rem to 3.4rem, 1.08): section headings and the function names in the functions index.
- **Title** (400, step-2: 1.6rem to 2.2rem): service and offering names.
- **Title Small** (400, step-1: 1.25rem to 1.5rem): process steps, promises and area column heads.
- **Lede** (Jost 380, step-1, 1.55, ink-soft, max 38em): the paragraph that follows a heading.
- **Body** (Jost 380, step-0: 1.03rem to 1.13rem, 1.65): running text; prose blocks cap at 68ch.
- **Body Small** (Jost 380, step--1, 1.55 to 1.6): summaries, list items and notes.
- **Label** (Jost 500, 0.75rem to 0.82rem, 0.12em to 0.2em tracking, uppercase): buttons, nav, arrow links, breadcrumbs, the hero function list, form labels and the mobile bar.
- **Numeral** (Jost 300, lining and tabular figures, 0.06em, gold-text on porcelain or gold on maroon): process step numbers, timeline times and counters.

### Named Rules
**The Lining Figures Rule.** Every numeral is set in Jost with `font-variant-numeric: lining-nums tabular-nums`. Marcellus's old-style digits were rejected; Marcellus never sets numbers.

**The One Weight Rule.** Marcellus is used at 400 only. Hierarchy comes from size, not from weight or colour.

**The Heading Stands Alone Rule.** A heading is never preceded by a small uppercase label. Breadcrumbs on inner pages are navigation, sit at the top of the page head with clear space, and are not eyebrows.

## Layout

A single centred container (max 1320px) with a fluid gutter (1.25rem to 4rem) and fluid section padding (5rem to 9rem). Sections alternate porcelain, porcelain tint and full-bleed maroon. Desktop compositions are asymmetric two-column grids (ratios such as 1:1.2, 0.9:1.4 and 1.35:1) with wide gaps (3rem to 6rem); one column is often sticky at `top: 7rem`. Lists are ruled rows separated by hairlines, not grids of cards. The hero fills 100svh, with copy anchored in the lower third over a darkened photograph.

Breakpoints: 1080px (nav collapses to the menu button; the process timeline turns vertical), 900px (all two-column grids stack; the functions index drops its sticky frame for inline thumbnails), 640px/600px (lists and forms go single-column), 560px (header enquire button hides; a fixed three-part maroon action bar appears at the bottom).

## Elevation & Depth

The system is flat. Depth comes from tonal bands (porcelain, tint, maroon), photographic veils (maroon-tinted gradients over images) and the translucent blurred header on scroll. Nothing is lifted with a drop shadow.

### Shadow Vocabulary
- **Focus halo** (`box-shadow: 0 0 0 3px rgba(200, 150, 62, 0.35)`): form fields on focus only, paired with a maroon border.

### Named Rules
**The Flat Ledger Rule.** Surfaces never cast shadows. Separation is a 1px hairline or a change of band colour.

## Shapes

Every control and container is square-cornered (0px): buttons, inputs, selects, chips, checkboxes, the enquiry aside and the mobile bar. The only curves are the arch frame (`999px 999px 0 0`), which crops photography with a fully rounded top and square base to echo the logo's scalloped border; the toran's sagging thread and round beads; and the small circular step markers in the enquiry progress bar. Hairlines are 1px throughout; the only heavier rule is the 2px enquiry progress bar.

## Components

### Buttons
Confident and quiet: tracked uppercase on a square slab.
- **Shape:** square (0px), min height 3.25rem, padding 0.9rem 1.75rem, a 1px border matching the fill, with an optional inline SVG icon at 1.05em.
- **Primary (gold):** gold fill, maroon-deep text. The main call to action on every page.
- **Maroon:** maroon fill, on-maroon text; deepens to maroon-deep on hover. Used where gold would compete.
- **Ghost:** transparent with a currentColor border. Hover turns the border and text gold. Used as the secondary action beside a gold button.
- **Hover / Focus:** 0.3s ease-out colour transitions, a 1px press on active, and a 2px gold focus outline offset 3px.

### Arrow Links
Tracked uppercase gold-text over a gold-soft 1px underline. On hover the gap to the arrow widens from 0.6rem to 0.95rem and the underline turns full gold.

### Chips
- **Style:** square, field-white ground, 1px ink border at 28%, 2.9rem tall.
- **State:** hover gives a maroon border; selected gives a maroon fill with on-maroon text; focus gives a gold outline.

### Inputs / Fields
- **Style:** field-white, a 1px ink border at 28%, square, 3.25rem tall, 1.05rem text, uppercase tracked labels above.
- **Focus:** maroon border plus the gold focus halo.
- **Error:** error-vermilion border and message text.
- **Checkbox:** a square 1.15rem box that fills maroon with a cream tick when checked.

### Navigation
A sticky header 5rem tall. On the home hero it is transparent with cream text, then becomes 94 to 96% porcelain with a 10px backdrop blur and a hairline once scrolled. Links are label type; hover and the current page show a gold underline. Under 1080px a square outlined menu button opens a full-height maroon panel with Marcellus links at 2rem and a two-column list of functions. Under 560px a fixed maroon-deep bottom bar holds the call, WhatsApp and gold Enquire actions.

### Functions Index (signature)
A ruled list of the ceremonies. Each row shows the Marcellus headline name, a gold-text Devanagari subtitle, a summary, a tracked "when" label and an arrow. Hover or focus draws a gold hairline across the row (0.7s), nudges the arrow 6px and turns the name maroon, while a sticky arch frame beside the list crossfades to that ceremony's mood image (0.9s fade, scale from 1.04). On mobile the frame becomes small inline thumbnails.

### Arch Frame and Mood Tag (signature)
Photography sits in arch frames over a porcelain-tint fill. Every stock image carries a bottom-right "Mood" tag: 0.68rem tracked uppercase white at 86% on a 45% ink plate.

### Toran Rule (signature)
A 220px hairline SVG under section headings: a gently sagging 1px gold thread with three marigold beads. On scroll it draws once over 1.2s, then the beads pop in. It is the brand's only ornament.

### Motion
Ease `cubic-bezier(0.16, 1, 0.3, 1)` (expo out). The hero copy fades and rises (1.4s, 0.14s stagger) while the hero image settles from 1.08 scale. Other content rises 18px once at 88% viewport. Images open upward through a clip mask (1.5s). Inertial scrolling is enabled for fine pointers only. Content is visible by default, and JavaScript opts elements into motion. Under `prefers-reduced-motion` nothing animates.

## Do's and Don'ts

### Do:
- **Do** keep porcelain at about 60%, maroon in whole bands at about 30%, and gold at 10% or less of any screen.
- **Do** use gold-text (#8a6420) for any gold text, icon or numeral on porcelain.
- **Do** set every numeral in Jost with lining and tabular figures.
- **Do** keep buttons, fields, chips and panels square (0px).
- **Do** crop feature photography in the arch frame, and label every stock image "Mood".
- **Do** separate content with 1px hairlines and band colour, not cards and shadows.
- **Do** use the toran rule as the single ornament, drawn under section headings.
- **Do** make every reveal one-time and slow, and render everything statically under reduced motion.

### Don't:
- **Don't** put a small uppercase eyebrow or kicker label above a heading.
- **Don't** set numbers in Marcellus; its old-style digits were rejected.
- **Don't** use gold #c8963e as text on porcelain or porcelain tint.
- **Don't** add drop shadows or rounded corners to controls or containers.
- **Don't** introduce a second ornament, extra accent hues, or multicolour fills beyond porcelain, maroon and gold.
- **Don't** present stock or borrowed imagery without its Mood tag, or as the agency's own work.
- **Don't** add looping, bouncing or carousel motion.
