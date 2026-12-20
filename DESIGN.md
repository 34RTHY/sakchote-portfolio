---
name: Sakchote Khemmarach, Fight Card Datasheet
description: A personal portfolio set as a datasheet crossed with a fight card. Three colours, one 7 degree lean, hard-edged slabs, three personas.
colors:
  vermilion: "#ff4a1f"
  vermilion-ink: "#131211"
  vermilion-text: "#c22d0a"
  vermilion-wash: "#ffe2d6"
  marker-yellow: "#ffd84d"
  sumi-black: "#131211"
  paper: "#f4f0e6"
  paper-shade: "#e9e4d6"
  graphite: "#55524a"
  hairline: "#d5cfbf"
  field-line: "#8a8577"
  flip-shade: "#23211e"
  flip-graphite: "#b9b4a6"
  flip-hairline: "#3a3732"
  flip-vermilion-text: "#ff6a45"
  night-paper: "#111315"
  night-ink: "#eeede8"
  night-coral: "#ff5d6c"
  blueprint-blue: "#0f3a8c"
  blueprint-white: "#f3f7ff"
  blueprint-yellow: "#ffd84d"
typography:
  display:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, min(7.6vw, 10.5svh), 6rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 75"
  body:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 62"
  button:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 112"
rounded:
  none: "0"
spacing:
  slab-offset: "0.4rem"
  gutter: "1.25rem"
  gutter-md: "2rem"
  section: "3rem"
  section-md: "4rem"
  band: "3.5rem"
  frame: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.vermilion-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.3rem"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sumi-black}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.3rem"
  slab:
    backgroundColor: "{colors.sumi-black}"
    textColor: "{colors.paper}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "0.3em 0.7em"
  slab-accent:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.vermilion-ink}"
    rounded: "{rounded.none}"
    padding: "0.3em 0.7em"
  section-heading-number:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.vermilion-ink}"
    rounded: "{rounded.none}"
    padding: "0 0.6rem"
    width: "3.4rem"
  section-heading-title:
    backgroundColor: "{colors.sumi-black}"
    textColor: "{colors.paper}"
    typography: "{typography.headline}"
    rounded: "{rounded.none}"
    padding: "0.35rem 1.4rem 0.4rem 1rem"
  card-row:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.sumi-black}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.1rem 0.9rem"
  card-row-hero:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.vermilion-ink}"
  card-row-tag:
    backgroundColor: "{colors.sumi-black}"
    textColor: "{colors.paper}"
    width: "5.5rem"
  hud-cell:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.sumi-black}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1rem 0.85rem"
  hud-cell-hover:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.vermilion-ink}"
  facts-cell:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.sumi-black}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1rem 0.8rem"
  plate:
    backgroundColor: "{colors.paper-shade}"
    rounded: "{rounded.none}"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sumi-black}"
    rounded: "{rounded.none}"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sumi-black}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.85rem"
  ticker:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.vermilion-ink}"
    padding: "0.6rem 0"
---

# Design System: Sakchote Khemmarach, Fight Card Datasheet

## Overview

**Creative North Star: "The Fight Card Datasheet"**

The site reads like a component datasheet that was typeset by whoever prints fight posters. The facts stay sober and exact (revision letters, figure numbers, spec tables, a signal trace), while the layout is loud: heavy wide capitals on black slabs, every slab leaning the same 7 degrees, each one sitting on a hard offset block of vermilion. The ground is warm paper in the default persona, and the first screen and the contact block flip to sumi black.

It is bold without being busy. Three colours do all the work, corners are never rounded, and depth comes from stacked blocks, never from blur. A light game-UI layer (ticker, stat cells with meters, a select chevron, a load curtain) gives the page a pulse, and every one of those effects runs once or only under the pointer.

Three personas re-skin the same sheet through CSS variables: Datasheet (default), Night shift and Blueprint. Each carries a small easter egg that exists only in that persona.

**Key Characteristics:**
- Three colours per persona: ink, paper, one accent. Components only use role variables.
- One lean: every slab skews 7 degrees (`--slant: -7deg`); long text inside is counter-skewed upright.
- Hard edges everywhere; depth is a solid offset block (0.3rem to 0.6rem), never a blur.
- One type family, Saira, at three widths: wide and heavy for display, normal for reading, condensed for labels.
- An inverted `.flip` field for the header band, the first screen, inner page heroes, the contact block and the footer.
- Motion plays once on entry or answers the pointer; all of it stops under reduced motion.

## Colors

Sumi black, warm paper and vermilion. Values live in `app/globals.css` under `:root, [data-theme="datasheet"]`; the other two personas replace the same variables.

### Primary
- **Vermilion** (`--accent`): the accent as a fill. Offset blocks, number tags, the current role row, the ticker band, primary buttons, meter segments, focus outline, the left bar on stat and fact cells.
- **Vermilion Ink** (`--accent-ink`): type on a vermilion fill. It is the sumi black, so vermilion blocks carry dark type.
- **Vermilion Text** (`--accent-text`): the darker tone for accent-coloured text and links on paper, where full vermilion would be too light to read. `.text-accent` maps here.
- **Vermilion Wash** (`--accent-soft`): a pale tint available as a quiet accent ground.

### Secondary
- **Marker Yellow** (`--pop`): a utility highlight only. Text selection and the scroll progress line under the header band. It is not a fourth brand colour and never fills a component.

### Neutral
- **Paper** (`--paper`): the page ground and ghost button fill.
- **Sumi Black** (`--ink`, `--rule`): type, slab fills, 2px frames, 3px rules between entries.
- **Paper Shade** (`--paper-2`): row, cell and plate grounds, one step off the page.
- **Graphite** (`--ink-2`): secondary text, labels, meta lines.
- **Hairline** (`--hair`): 1px table lines, empty meter segments, diagram dividers.
- **Field Line** (`--field-line`): input borders at rest.
- **Flip Shade, Flip Graphite, Flip Hairline, Flip Vermilion Text** (`--f-*`): the same roles inside a `.flip` field, where ink is the ground and paper is the type.

### Personas
- **Datasheet** (default): paper, sumi black, vermilion.
- **Night shift**: Night Paper ground, Night Ink type, Night Coral accent. Dark scheme.
- **Blueprint**: Blueprint Blue ground, Blueprint White type, Blueprint Yellow accent. Dark scheme; its highlight colour becomes a coral.

### Named Rules
**The Three Colours Rule.** A persona is ink, paper and one accent. Shades of those three (`paper-2`, `ink-2`, `hair`) are allowed; a second hue is not.

**The Role Variable Rule.** Components use `--paper`, `--ink`, `--accent` and friends, never a hex. That is what lets `.flip` and the personas re-skin everything for free.

**The Two Vermilions Rule.** Accent as a fill is `--accent`; accent as text is `--accent-text`. Do not set small text in the fill tone.

## Typography

**Display Font:** Saira, width 125, weight 900 (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Saira, normal width, weight 400
**Label Font:** Saira, width 62, weight 700

**Character:** One variable family pushed to both ends of its width axis. Wide and heavy for names and titles, plain for reading, tightly condensed and tracked for labels, so the contrast comes from width instead of from a second typeface. Loaded once through `next/font` with the `wdth` axis in `app/layout.tsx`; roles are set by `--f-*` (family), `--fv-*` (width) and `--fw-*` (weight).

### Hierarchy
- **Display** (900, width 125, `clamp(1.5rem, min(7.6vw, 10.5svh), 6rem)`, line-height 1, tracking -0.02em, uppercase): the name on the first screen. It scales with window height as well as width. Inner page titles use the same role at `clamp(1.35rem, 4.9vw, 3.5rem)`.
- **Headline** (900, width 125, `clamp(1.2rem, 5.6vw, 1.875rem)` rising to 3rem from 768px, uppercase): section titles on their slab. Row and block names use it at 1.5rem to 2.25rem.
- **Stamp** (900, width 125, tracking 0, line-height 0.95, uppercase): revision letters, plate numbers, the ticker, the header mark.
- **Title** (700, width 75, 1.5rem rising to 1.75rem, tight leading): role and degree headings inside an entry.
- **Body** (400, 1.0625rem, line-height 1.65): running text, capped at 66ch by `.measure`. Lead lines are 600 at 1.25rem to 1.5rem.
- **Button** (800, width 112, 1rem, tracking 0.02em, uppercase): buttons and the inline "read more" link (0.9375rem).
- **Label** (700, width 62, 0.875rem, tracking 0.14em, uppercase, graphite): table heads, dates, breadcrumbs, tag runs (tracking 0.1em). Small notes and captions are 0.875rem at normal width.
- Numbers use tabular lining figures (`.num`).

### Named Rules
**The One Family Rule.** Saira only. Hierarchy is made with width and weight, never with a second typeface.

**The Upright Rule.** Display capitals may lean with their slab. Anything longer than a name sits in `.upright` so it reads straight.

## Layout

A single centred frame, 72rem wide, with 1.25rem gutters (2rem from 768px). Sections stack with 3rem of vertical padding (4rem from 768px). Entries inside a section are two columns from 768px, a 17rem identity column beside the text; project blocks use a 7 to 5 split on a 12 column grid and alternate sides. Entries are separated by a 3px ink rule, not by boxes.

The header band is sticky, 3.5rem tall, on a `.flip` field, with a 3px scroll progress line on its bottom edge.

**The first screen.** One window tall (`100svh` minus the band): name slab, signal trace, summary with two actions beside the revision history rows, ticker on the bottom edge. Its type and spacing clamp against `svh` so it fits short laptops, and rows tighten below 840px of height. From 1100px wide and 740px tall it is pinned (`position: sticky`) while the rest of the page, `.after-hero`, slides over it with a vermilion top edge and the hero recedes (scale 0.92, fades to 0.25). Below that size it scrolls normally. There is no scroll snapping anywhere.

A leaning container moves its top right and its bottom left, so leaning groups carry side margin (`.card-rows` 1.6rem, `.hud` 0.6rem). Long lists lean row by row (`.card-rows.each`) instead of as one block.

Breakpoints in use: 640px, 768px, 1024px, 1280px, plus the pin condition above.

**The check after layout work.** Scan every page from 360px to 1920px wide for clipped text and sideways scroll, and confirm the first screen fits at 1366x768 with nothing cut off.

## Elevation & Depth

No blurred shadows. Depth is a second solid block: an element sits on a hard offset copy of itself in the accent (or in ink when the element is already accent).

### Shadow Vocabulary
- **Slab stack** (`box-shadow: 0.4rem 0.4rem 0 var(--accent)`): title slabs, cards, the toast. `0.45rem` on section titles.
- **Ink stack** (`box-shadow: 0.35rem 0.35rem 0 var(--ink)`): buttons at rest; ghost buttons use the accent instead.
- **Lift** (`translate -0.3rem -0.3rem` with `0.45rem` to `0.6rem` accent block): rows and plates under the pointer.
- **Diagram frame** (`box-shadow: 0.5rem 0.5rem 0 var(--accent)`).
- **Focus field** (`box-shadow: 0.3rem 0.3rem 0 var(--accent)`): inputs on focus.

### Named Rules
**The Closing Block Rule.** A button moves toward its offset block on hover (0.15rem) and lands on it when pressed (0.35rem, shadow 0). Rows and plates do the opposite and lift away. Pressing closes, pointing lifts.

**The Solid Block Rule.** Offsets are always solid, zero blur, and always down and to the right.

## Shapes

Every corner is square. Frames are 2px ink lines; entry dividers are 3px; table lines are 1px hairlines. The recurring silhouette is the parallelogram: `skewX(-7deg)` on slabs, number tags, buttons, rows, stat cells, nav items, the small square separators between tags, and the ticker text. The seal is the one rotated square (7 degrees the other way). Hatching (`repeating-linear-gradient`) marks empty or failed states in plates and diagrams.

**The Section Seam Rule.** Sections are told apart quietly. Section grounds alternate between paper and the darker paper tone (`.ground-2`); the change of tone is the divider. Each title card sits exactly centred on that seam, half above and half below at any width (`.sheet-h2`, `translate: 0 -50%`). Two exceptions: About follows the ticker, so its title stays inside (`inset`); Contact is a black field, so its card is vermilion (`tone="accent"`). Inside a section, items are separated by a graphic, never a plain rule: Experience is a timeline (`.timeline`, `.tl-item`, `.tl-node`) with an arrowhead at "now" and a node per role carrying its revision letter, filled when the role is still running; projects are separated by a strip of leaning grey slashes (`.project-item`), each project is an image and a text column of equal height with the link pinned to the bottom, and the section ends on one large button to all projects (`.btn-lg`) with no list of names. The user arrived here on 2026-12-20 after rejecting, in order: one flat ground ("very hard to distinct"), full-width black title bands ("too obvious"), titles with a gap below the seam ("looks bad"), and black rules between items. They also had the pinned first screen with the page sliding over it removed. Do not bring any of those back.

**The Return Rule.** Coming back to a page is instant and exact. `components/ScrollMemory.tsx` saves the scroll position in session storage while scrolling, at the moment of any click on a link, button or clickable block, and when the page is hidden; it keys each position to the browser history entry (Navigation API, with the page address as fallback), so two visits to the same page keep separate positions. Scrolling is instant by default; only the header section links turn smooth scrolling on for one jump (`smoothOnce` in `components/Header.tsx`). Every role, project, award and school entry has its own anchor id (`role-`, `project-`, `award-`, `school-` plus the slug), and a case study breadcrumb points at that anchor, acting as Back when the visitor came from there (`components/BackLink.tsx`). Hover-lift (`.lift`) is applied only by `components/CardLink.tsx`, which also makes the block clickable, so a hover never promises a click that does nothing. Do not add global `scroll-behavior: smooth`.

**The One Lean Rule.** The only angle is 7 degrees, taken from `--slant` and `--unslant`. No second skew, no rounding, no circles as containers.

## Components

### Buttons
- **Shape:** leaning slab, 2px ink border, square corners, padding 0.7rem 1.3rem, wide heavy capitals.
- **Primary:** vermilion fill, dark type, ink offset block.
- **Ghost:** paper fill, ink type, vermilion offset block.
- **Hover / Active:** slides toward the block, then closes onto it; the arrow icon travels 3px; a light stripe crosses once.
- **Focus:** 3px vermilion outline, 3px offset (global).
- **Inline link (`.more`):** button type in vermilion text with an arrow that travels 6px; underlines on hover.

### Section heading (`SectionHeading`, `.sheet-h2`)
A vermilion number tag beside a black title slab on a vermilion offset block. Both slam in from the left as they scroll into view. Sub-headings (`.sheet-h3`) are plain with a 3px rule beneath.

### Title slab (`.title-slab slab stack`)
The page title as one whole leaning slab on its vermilion offset block; every edge of both is visible, nothing runs off the frame. Used for the name on the first screen and for inner page titles in `DetailHero`.

### Fight card rows (`.card-rows`, `.card-row`)
A stack of leaning rows: a black tag cell with a vermilion right edge, then the body. `.hero` inverts one row to vermilion (the current role). `.minor` gives a quieter outlined tag for lesser results. `.each` leans rows one by one for long or two-column lists (awards). On hover a row lifts onto a vermilion block and a chevron appears at its left.

### Stat cells (`StatHud`, `.hud`, `.meter`)
Four leaning cells with a vermilion left bar, a label, a counted-up number and a ten-segment meter. Counts come from the data files. Hover fills the cell with vermilion.

### Facts (`.facts`)
The status bar under an inner page title: labelled cells on paper shade with a vermilion left bar. This is the one place role, timeline and stack are stated.

### Project block (`ProjectFigure`, `.plate`, `.plate-no`)
A framed image plate with a stamped index number on its corner, a title, one optional metric slab, a tagline and a "read more" link. No tag rows.

### Card (`.card`)
A 2px ink frame on paper with a vermilion offset block. Used for the persona picker and the project count strip.

### Spec table (`.spec`)
Label-style heads over a 3px rule, hairline rows, bold row headers. Clickable rows (`.go`) invert to ink with a vermilion bar drawing in from the left.

### Tags (`.tags`)
A single inline run of condensed uppercase labels separated by small leaning vermilion squares. Not chips: no fill, no border, no pill.

### Fields (`.field`)
Square, 2px field-line border, paper ground. Border goes to ink on hover; on focus it gains a vermilion offset block.

### Navigation (`Header`)
A flipped sticky band: the initials on a vermilion slab, leaning condensed uppercase links, a bordered resume link, and a numbered list on small screens. `ScrollMemory` and `BackLink` return the reader to the exact scroll position when they go back.

### Ticker, signal and seal
`Ticker` is a vermilion band of stamp capitals scrolling along the bottom of the first screen; it pauses under the pointer. `Waveform` draws a live signal under the name, and its shape changes with the persona. `Seal` is a rotated square stamp and a button; what it does depends on the persona.

### Background art (`.art-chip`, `.art-circuit`)
A faint line drawing of a chip package, lower right of the first screen, 13 percent opacity, rotated 7 degrees, shown from 1024px. It never crosses the name or the signal. From 1680px a second, smaller drawing (a filter and a buffer amplifier) sits in the left margin beside the signal, drawn the same way; its width follows the margin so it never reaches the text column.

### Emphasis (`.ink-line`)
Semibold text with a 2px vermilion underline that draws in once as it scrolls into view.

### Diagrams (`components/diagrams`, `.qd-*`)
Interactive figures inside case studies, built from the same parts: a card frame on an offset block, leaning label-type controls, square cells, hatching for failed states, a note line. To add one: write a client component in `components/diagrams/`, add its id to `DiagramId` in `data/content.ts`, register it in the `diagrams` map in `components/ContentRenderer.tsx`, then place a `{ type: "diagram", id, caption, steps? }` block in the content. The caption must explain the figure in words, and the diagram must hold a meaningful still state under reduced motion.

### Personas and easter eggs
A persona is an entry in `data/themes.ts` plus a `[data-theme="<id>"]` block of the same variables in `app/globals.css`, including the `--f-*` values for flipped fields. `PersonaSwitch` applies it and the saved choice is restored before first paint. To add one: add the theme entry (id, label, note, egg, swatch), add the variable block, add the `.only-<id>` display rules, and give `Waveform` a signal shape for it.

An easter egg is something that exists in one persona only, described in that theme's `egg` field and built with `.only-<id>` elements or `[data-theme]` rules. Datasheet: sine signal, a REV seal that stamps APPROVED. Night shift: heartbeat signal, crescent seal, live clock in the band, blinking caret after the name, an extra ticker line. Blueprint: drafting grid, square signal, a seal that toggles rulers, a dimension line under the name, dashed frames, centre lines after section titles, a title block in the footer, crosshair cursor. An egg is a reward for switching, never a fix for a plain default.

### Motion
- **On load, once:** three leaning slabs clear the screen (0.55s); the name's letters drop in (0.55s, spring, 26ms apart); slabs wipe in from the left (0.7s); blocks rise 14px (0.7s); rows slam in from the right (0.5s).
- **On scroll, once per element, only where scroll timelines are supported:** section headings slam in, `.reveal` blocks rise 26px, the ink line draws, the progress line grows, the pinned hero recedes. Without support everything is simply visible.
- **Under the pointer:** rows and plates lift, buttons close, a stripe crosses the button, the select chevron nudges, revision letters flip, `Tilt` leans content toward the pointer.
- **Continuous:** only the ticker (26s loop, pauses on hover), the signal trace (stops when off screen) and the night caret.
- **Between states:** page changes wipe in on the diagonal (0.5s); a persona change spreads from the click point (0.7s) and a toast confirms it (1.9s).
- **Easing:** `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for movement, `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` for impacts.
- **Reduced motion:** all animations and transitions are off, the curtain and progress line are removed, smooth scrolling is off, and the script-driven pieces (signal, count-up, tilt, view transitions) do not start.

## Do's and Don'ts

### Do:
- **Do** build with the three role colours and their shades through the CSS variables, so `.flip` and every persona keep working.
- **Do** take every angle from `--slant` (7 degrees) and put long text in `.upright`.
- **Do** keep corners square and make depth with a solid offset block, down and to the right.
- **Do** set titles in wide heavy Saira capitals, body at normal width, labels condensed and tracked.
- **Do** use `--accent-text` for accent-coloured text and `--accent` for fills.
- **Do** make entry motion play once and give every animated piece a complete still state.
- **Do** state a project's role, timeline and stack once, in the facts bar on its own page.
- **Do** scan pages from 360px to 1920px wide for clipped text and sideways scroll after layout work, and confirm the first screen fits at 1366x768.
- **Do** make the default persona stronger when it feels plain.

### Don't:
- **Don't** use pills or rounded cards. No border radius on any container, button, tag or field.
- **Don't** lay a full-screen dot or grid texture over the default persona. The drafting grid belongs to Blueprint only; the default gets one piece of corner art at most.
- **Don't** use em dashes or typed arrows in copy. Use commas, full stops and the arrow icon.
- **Don't** repeat metadata tag rows (role, timeline, stack) on project blocks.
- **Don't** add scroll snapping. The first screen is pinned and covered; the scroll stays free.
- **Don't** add another persona to fix a plain default.
- **Don't** introduce a second typeface, a second accent hue, a second angle or a blurred shadow.
- **Don't** set small text in full vermilion on paper.
- **Don't** let anything loop forever besides the ticker, the signal and the night caret.
