---
name: Sakchote Khemmarach, Datasheet
description: A personal portfolio written up as a modern electronic component datasheet, with three persona themes.
colors:
  signal-crimson: "#d0122f"
  crimson-ink: "#ffffff"
  crimson-blush: "#fdecee"
  highlighter-yellow: "#ffd84d"
  highlighter-ink: "#141414"
  sheet-white: "#ffffff"
  plate-grey: "#f4f4f1"
  press-black: "#141414"
  graphite: "#4b4b48"
  rule-black: "#141414"
  hairline: "#e2e2dd"
  field-line: "#8a8a85"
  night-coral: "#ff5d6c"
  night-coral-ink: "#111315"
  night-blush: "#34191d"
  night-highlighter: "#ffd84d"
  night-highlighter-ink: "#111315"
  night-sheet: "#111315"
  night-plate: "#1a1d20"
  night-ink: "#eeede8"
  night-graphite: "#aeada7"
  night-rule: "#eeede8"
  night-hairline: "#2d3135"
  night-field-line: "#6b7077"
  blueprint-yellow: "#ffd84d"
  blueprint-yellow-ink: "#0f3a8c"
  blueprint-wash: "#1d4fa8"
  blueprint-salmon: "#ff8a7a"
  blueprint-salmon-ink: "#0f3a8c"
  blueprint-sheet: "#0f3a8c"
  blueprint-plate: "#13459f"
  blueprint-ink: "#f3f7ff"
  blueprint-graphite: "#c3d3f2"
  blueprint-rule: "#f3f7ff"
  blueprint-hairline: "#3d64ad"
  blueprint-field-line: "#8fa9dc"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 9vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 104"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 104"
  section:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 104"
  stamp:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0"
    fontVariation: "\"wdth\" 62"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "\"wdth\" 92"
  lede:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"kern\", \"liga\""
  caption:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  focus: "6px"
  field: "12px"
  plate: "16px"
  pill: "999px"
spacing:
  gutter: "1.25rem"
  gutter-md: "2rem"
  section: "3rem"
  section-md: "4rem"
  heading-gap: "2.25rem"
  cell: "0.85rem 0.9rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.crimson-ink}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.35rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.signal-crimson}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.35rem"
  button-ghost-hover:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.crimson-ink}"
  section-number-chip:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.crimson-ink}"
    rounded: "{rounded.pill}"
    height: "2.6rem"
    padding: "0 0.5rem"
  spec-row-hover:
    backgroundColor: "{colors.crimson-blush}"
  field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.press-black}"
    rounded: "{rounded.field}"
    padding: "0.7rem 0.85rem"
  plate:
    backgroundColor: "{colors.plate-grey}"
    rounded: "{rounded.plate}"
  card:
    backgroundColor: "{colors.sheet-white}"
    rounded: "{rounded.plate}"
    padding: "1.25rem"
  document-band:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.crimson-ink}"
    height: "3.5rem"
  band-nav-link-active:
    backgroundColor: "{colors.crimson-ink}"
    textColor: "{colors.signal-crimson}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.75rem"
  persona-chip:
    backgroundColor: "transparent"
    textColor: "{colors.press-black}"
    rounded: "{rounded.pill}"
    padding: "0.375rem 0.75rem"
  persona-chip-active:
    backgroundColor: "{colors.signal-crimson}"
    textColor: "{colors.crimson-ink}"
---

# Design System: Sakchote Khemmarach, Datasheet

## Overview

**Creative North Star: "The Living Datasheet"**

The site documents a person the way an engineer documents a part worth specifying: a part number in a crimson document band, a revision history, numbered sections, captioned tables and figures. It is a printed spec sheet that has come alive. The facts sit in open, hairline-ruled tables rather than in slogans, and the play lives in motion and in small touches of colour: the name drops in letter by letter, a live oscilloscope trace runs under it and answers the pointer, section rules draw themselves and number chips pop as they scroll in.

The geometry is soft and modern against the strict document structure: pill buttons and chips, 16px plates and cards, 12px fields. One family, Archivo, does every job by moving along its width axis: a heavy, wide, mixed-case display for headings, condensed capitals only for printed marks, and a normal-width reading face at 17px with generous leading. Density is relaxed; whitespace and the 3px rules do the separating, not boxes or tinted bands.

Every colour is a CSS variable, and the whole document re-skins in place through three persona themes (Datasheet, Night shift, Blueprint). The structure, type and motion never change between personas; only the variable values do.

**Key Characteristics:**
- One manufacturer colour per persona, used for the band, number chips, links, actions and the signal trace.
- One highlighter colour per persona, used only for the reading-progress bar and text selection.
- Numbered everything: sections 1 to n, and "Table n." and "Figure n." captions counted per page.
- Open tables with hairline rows and a strong rule under the head; no cell boxes.
- Soft geometry (pills, 16px plates) on a strict document grid.
- Playful motion with a spring reserved for named moments; all of it off under reduced motion.

## Colors

A white sheet, near-black ink and one saturated manufacturer colour, with a highlighter yellow for the reading-progress bar and selection; each persona swaps the values but keeps the roles.

The roles map to CSS variables in `app/globals.css`: `--paper`, `--paper-2`, `--ink`, `--ink-2`, `--rule`, `--hair`, `--accent`, `--accent-ink`, `--accent-soft`, `--pop`, `--pop-ink`, `--field-line`, plus `--shadow` (an RGB triplet used only inside hover shadows). Components only ever read the variables, never a persona's hex.

### Primary
- **Signal Crimson** (Datasheet `--accent`): the manufacturer colour. The sticky document band, section number chips, primary and ghost buttons, inline "more" links, the oscilloscope trace, focus rings, field focus borders, the active persona chip. **Crimson Ink** is the text on it.
- **Night Coral** (Night shift `--accent`) and **Blueprint Yellow** (Blueprint `--accent`) fill the same role in the other personas, each with its own ink.

### Secondary
- **Highlighter Yellow** (Datasheet and Night shift `--pop`): the reading-progress bar under the band, `::selection`. **Blueprint Salmon** takes this role on Blueprint, where yellow is already the accent.

### Tertiary
- **Crimson Blush** (Datasheet `--accent-soft`; Night Blush and Blueprint Wash in the others): the quiet tint behind hovered linking table rows and the 4px field focus halo.

### Neutral
- **Sheet White / Night Sheet / Blueprint Sheet** (`--paper`): the page, cards and fields.
- **Plate Grey / Night Plate / Blueprint Plate** (`--paper-2`): figure plates, the lightbox frame, the scrollbar track.
- **Press Black / Night Ink / Blueprint Ink** (`--ink`, also `--rule`): body text, headings, and the 3px section rules and 2px table-head rules.
- **Graphite** (`--ink-2`): secondary text, captions, labels, table-head text, placeholders.
- **Hairline** (`--hair`): table row dividers, card and plate borders, the scope's dashed baseline.
- **Field Line / Night Field Line / Blueprint Field Line** (`--field-line`): the resting stroke of text fields, darker than the hairline so an empty field reads as a control.

### Named Rules
**The One Manufacturer Colour Rule.** Each persona has exactly one accent and it does all the signalling: band, chips, actions, trace. Nothing else is saturated except the highlighter.

**The Quiet Emphasis Rule.** The highlighter colours only the reading-progress bar and text selection; no phrase in running text gets a marker swipe (the user removed one in About on 2026-12-09 as out of place). To emphasise a phrase, use `.ink-line`: 650 weight in ink with a 2px underline in the accent at 45% strength that draws in once as it scrolls into view, and is simply present without scroll-driven animation or under reduced motion. One phrase per page.

**The Variables Only Rule.** No component carries a hex colour. Add a persona by adding an entry to `data/themes.ts` (id, label, one-line note, and a paper/ink/accent swatch) and a matching `[data-theme="<id>"]` block in `app/globals.css` that sets every role variable, `color-scheme`, and `--shadow`. The pre-paint script in `app/layout.tsx` and the switch pick it up from the themes list.

## Typography

**Display Font:** Archivo (variable, `wdth` axis loaded) with ui-sans-serif, system-ui fallback
**Body Font:** Archivo
**Label/Mono Font:** Archivo; there is no second family

**Character:** One grotesque stretched along its width axis. Wide and heavy (wdth 104, weight 800, tight tracking) it is the confident, friendly display; squeezed to wdth 62 in capitals it becomes the printed part-number stamp; at normal width it is an easy 17px reading face.

### Hierarchy
- **Display** (800, clamp(3rem, 9vw, 5.75rem), 1.02, wdth 104, -0.035em, mixed case): the person's name in the hero only, set letter by letter so each letter can drop in.
- **Headline** (800, clamp(2.5rem, 7vw, 5rem), 1.02, wdth 104): detail-page and index-page titles, always followed by a drawn 3px rule. The 404 numeral uses the same face in crimson.
- **Section** (800, 2.25rem rising to 3rem from 768px, wdth 104): numbered section titles beside their number chip. Organisation names in linking tables use the same face at 1.5rem to 1.875rem.
- **Stamp** (800, wdth 62, uppercase, 0.9 line-height, no tracking): printed marks only: the part number in the band (1.5rem) and the revision letters in Table 1 (1.875rem to 2.25rem, crimson).
- **Title** (700, 1.5rem, wdth 92): project titles beside figures; detail-nav titles at 1.125rem.
- **Lede** (600, 1.25rem rising to 1.5rem, snug leading): the one-line summary under the hero name and the company line under detail titles.
- **Body** (400, 1.0625rem, 1.65, max 66ch; detail prose column 68ch): all reading text. Kerning and ligatures on. Numbers in tables use tabular lining figures.
- **Caption** (400, 0.8125rem, graphite, under the table): "Table n." captions; figure captions at 0.875rem with "Figure n." in semibold ink.
- **Label** (700, 0.75rem, 0.08em tracking, uppercase, graphite): table column heads, the persona legend, "At a glance", detail-nav direction, the scope readout.

### Named Rules
**The Width Axis Rule.** Hierarchy comes from Archivo's width and weight, never from a second family. Wide (104) for headings, condensed (62) for stamps, 92 for titles, normal for reading.

**The Stamp Is A Mark Rule.** Condensed capitals are reserved for printed marks (part number, revision letters). Headings stay mixed case.

**The Numbered Document Rule.** Home sections are numbered 1 to n in chips. Every table carries a bottom caption beginning "Table n." and every figure a caption beginning "Figure n.", numbered in reading order per page, restarting at 1 on each detail page.

## Layout

A single centred column, max 72rem (`max-w-6xl`), with 1.25rem gutters that open to 2rem from 768px. Home sections stack in a fixed order with 3rem vertical padding, 4rem from 768px; each opens with its numbered heading and 2.25rem of space below the rule. Sections sit directly on the page colour, separated by space and their own 3px rule, never by background bands.

Inside a section the common split is two columns from 768px (`md:grid-cols-2`, or 5fr/7fr in the hero, 7fr/5fr for project figures) collapsing to one. Detail pages put a 68ch prose column beside a side column from 1024px. Tables run full width of their column with 0.85rem by 0.9rem cells; their row-header column is 34%, fixed at 11rem from 768px. The sticky band is 3.5rem tall and `scroll-padding-top` is 5rem so anchors land clear of it.

Breakpoints are Tailwind's defaults: 640px, 768px, 1024px, 1280px. The band's contents links appear from 768px; below that a Menu pill opens a numbered contents list.

## Elevation & Depth

Flat at rest. Depth is conveyed by rules (3px section and title rules, 2px table-head rules, 1px hairlines) and by the plate-grey fill of figures. Shadows appear only as a response to hover, are soft and dark (never coloured, never glowing), and are tinted per persona through the `--shadow` triplet.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 8px 20px -8px rgb(var(--shadow) / 0.45)`): under a hovered button as it rises 2px.
- **Plate lift** (`box-shadow: 0 18px 40px -18px rgb(var(--shadow) / 0.45)`): under a hovered figure plate as it rises 4px.
- **Field halo** (`box-shadow: 0 0 0 4px var(--accent-soft)`): the focus ring of a text field; a flat blush halo, not a blur.

### Named Rules
**The Flat Until Touched Rule.** Nothing casts a shadow at rest. A shadow is the visible half of a hover lift and leaves with it.

## Shapes

Soft geometry on a strict sheet. Four radii and nothing between them: fully round pills (999px) for buttons, chips, band links, list bullets and the section number chips; 16px for figure plates, cards, the persona panel, detail-nav cells and the lightbox frame; 12px for text fields; 6px on the focus outline. Borders are 1px hairlines on plates, cards and fields (1.5px on fields), 2px on pill buttons and persona chips. Rules are straight, square-ended bars: 3px under section and page titles and atop the footer, 2px under table heads and h3s.

Drawn arrows (`components/Arrow.tsx`) are 24px-grid SVG strokes at weight 2 with square caps, sized to 1em of the surrounding text, in four directions: right, left, down, out.

## Components

### Buttons
Confident pills that rise to meet the pointer.
- **Shape:** pill (999px), 2px crimson border, 0.7rem by 1.35rem, 700 weight at 1rem; navigating buttons end in a drawn arrow.
- **Primary:** crimson fill, crimson-ink text. Used for the resume download and form submit.
- **Ghost:** transparent with crimson text and border; fills crimson on hover.
- **Hover / Active:** rises 2px with the button-lift shadow; the arrow travels 3px in its direction (down for downloads). Press settles to scale 0.97. Disabled is 55% opacity with no motion. Focus uses the global 2.5px crimson outline, 3px offset, 6px radius.

### More links
Inline "Read the case study" style links: crimson 700 text with a right arrow that travels 5px on hover while the text underlines.

### Chips
- **Section number chip:** crimson pill at least 2.6rem square, 1.15rem 800 tabular numeral. Pops in with a spring when its heading scrolls into view.
- **Persona chip:** pill with a 2px hairline border, 0.875rem bold label, and a 16px conic swatch (paper, ink, accent) that turns 180deg on hover. Hover lifts 2px and borders crimson on the spring; active is filled crimson with `aria-pressed`.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** card on the page colour; plate on plate grey.
- **Shadow Strategy:** flat; plates lift on hover (see Elevation).
- **Border:** 1px hairline.
- **Internal Padding:** 1.25rem for cards and detail-nav cells; images inside plates are contained with 0.75rem inset and zoom to 1.04 on hover.

### Inputs / Fields
- **Style:** page-colour fill, 1.5px field-line stroke, 12px radius, 0.7rem by 0.85rem, inherits the body font.
- **Hover:** stroke darkens to ink.
- **Focus:** stroke turns crimson with the 4px blush halo; no outline.

### Spec tables
The core of the sheet. Open rows with 1px hairline dividers, a 2px ink rule under an uppercase label head, bold row headers, a bottom caption. Rows that link somewhere (the whole row is the hit area) tint to blush and nudge their last cell 6px right on hover; in Table 1 the revision letter spins once on its Y axis with the spring.

### Navigation
- **Document band:** sticky, 3.5rem, solid crimson. Part-number stamp (tilts -3deg and grows on hover) and name on the left; contents links as pills that tint on hover and fill crimson-ink when their section is active; a ringed Resume pill; the revision and date from 1280px. A 3px highlighter progress bar fills along its bottom edge as the page scrolls.
- **Mobile:** a Menu pill opens a numbered contents list whose items rise in with a 40ms stagger.
- **Detail nav:** previous/next as 16px cards that fill crimson and rise 4px on hover, arrows nudging outward.
- **Breadcrumb:** small graphite text with a slash separator, crimson on hover.

### Signal Trace (signature)
A live oscilloscope trace under the hero name: a 3px crimson tapered sine over a dashed hairline baseline, ending on a 3px rule that draws in on load. It plays on load, then eases to a stop four seconds after the last pointer activity so nothing moves beside text being read; pointer movement over the hero wakes it, x setting frequency and y amplitude, eased toward the target each frame, with a "CH1 · f Hz · a V" label readout. Decorative (`aria-hidden`), paused off screen, static under reduced motion.

### Persona Switch (signature)
A 16px card closing section 1 ("Pick a persona") and a compact copy in the footer. Choosing a persona sets `data-theme`, saves it, and, where view transitions exist, spreads the new theme out as a circle from the click point over 0.7s.

## Do's and Don'ts

### Do:
- **Do** use `--ease-out` (cubic-bezier(0.16, 1, 0.3, 1)) for every hover, lift, nudge, reveal and draw, at 0.2s to 0.9s.
- **Do** keep `--ease-spring` (cubic-bezier(0.34, 1.56, 0.64, 1)) for the named playful moments only: the name drop, the number-chip pop, the revision-letter flip and the persona chips.
- **Do** put scroll-driven motion (section rules, chip pops, `.reveal`, the progress bar) inside `@supports (animation-timeline: view())` so content is fully visible where it is unsupported.
- **Do** switch every animation and transition off under `prefers-reduced-motion: reduce`, including the view transition, the progress bar and the signal trace's loop.
- **Do** caption every table "Table n." below it and every figure "Figure n.", numbered in reading order on each page.
- **Do** set numbers in tables with tabular lining figures.
- **Do** read every colour from the persona variables, and add a persona through `data/themes.ts` plus a `[data-theme]` block.
- **Do** use the four radii only: 999px pills, 16px plates and cards, 12px fields, 6px focus outline.
- **Do** let continuous motion settle: anything that loops beside reading text (the signal trace) comes to rest when the pointer is idle.

### Don't:
- **Don't** use gradient text.
- **Don't** add glow, glassmorphism or backdrop blur; hover shadows are soft, dark and drop away with the hover.
- **Don't** type Unicode arrows in UI; use the drawn `Arrow` component.
- **Don't** use a monospace face or code styling as costume; data reads in Archivo with tabular figures.
- **Don't** tint section backgrounds into bands; the crimson document band is the only filled band.
- **Don't** set headings in condensed capitals; the stamp face is for printed marks.
- **Don't** put a spring on ordinary hovers.
- **Don't** box table cells; rows are separated by hairlines only.
