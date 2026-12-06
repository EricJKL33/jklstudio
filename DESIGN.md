---
name: Eric Gicquel
description: A web developer's CV drawn as one transit line, from first job to "you are here".
colors:
  line-blue: "#1b3f94"
  line-blue-deep: "#12306f"
  signal-red: "#e1251b"
  signal-red-deep: "#a9180f"
  platform-yellow: "#ffcc1f"
  map-paper: "#f2f4f1"
  map-paper-deep: "#e4e8e3"
  planned-grey: "#c4cbc5"
  ink: "#141414"
  ink-soft: "#424a45"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.25rem, 9.2vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.125rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 2.6vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\" 1"
rounded:
  plaque: "0.375rem"
  code: "0.25em"
  pill: "999px"
  stop: "50%"
spacing:
  track: "1.125rem"
  branch: "0.5rem"
  dot: "2.5rem"
  rail-gap: "clamp(1rem, 2.5vw, 2rem)"
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  max: "78rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.85em 1.4em 0.75em"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.signal-red-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.85em 1.4em 0.75em"
  station-code:
    backgroundColor: "{colors.line-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.code}"
    padding: "0.15em 0.4em 0.05em"
  name-board:
    backgroundColor: "{colors.line-blue}"
    textColor: "{colors.white}"
    typography: "{typography.display}"
  interchange-plaque:
    backgroundColor: "{colors.line-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.plaque}"
    padding: "0.45rem 0.9rem 0.3rem"
  station-dot:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.stop}"
    size: "{spacing.dot}"
  station-dot-now:
    backgroundColor: "{colors.platform-yellow}"
    rounded: "{rounded.stop}"
    size: "{spacing.dot}"
  stack-chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.65rem 0.08rem"
  takeaway-note:
    backgroundColor: "{colors.map-paper-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plaque}"
    padding: "0.75rem 1rem 0.6rem"
  terminus-band:
    backgroundColor: "{colors.line-blue}"
    textColor: "{colors.white}"
---

# Design System: Eric Gicquel

## Overview

**Creative North Star: "La ligne"**

The CV is a metro line drawn on map paper. One thick line runs the whole page: it leaves the hero as a horizontal route through the eras of a life, turns back with 45-degree chamfers, and descends the left margin through every section to a blue terminus band. Jobs are stations, shipped sites are interchanges branched off the station where they were built, skills are short branch lines of stops. Everything sits on the line; nothing floats on a card.

The system is wayfinding signage, not editorial decoration. Colour is strictly economical: each hue has one job and is never borrowed for another. Type is a single signage face (Overpass) used heavy for boards and plaques and plain for reading. Depth comes from ink rings, thick strokes and solid colour blocks, never from shadows.

The line is alive with scroll: the full route is laid in planned grey, and the blue travelled stroke advances to a point 60% down the viewport, ringing stations dark as it reaches them. With reduced motion the line is fully drawn and blue; without JavaScript, CSS rails draw a straight blue line.

**Key Characteristics:**
- One continuous line, 1.125rem thick, built from straight runs and 45-degree chamfers, drawn from real DOM positions.
- White station dots ringed in 6px ink; the current position alone is platform yellow.
- Line-blue plaques and boards carry white wayfinding type; station codes (A1-A4) are addresses shared by the nav and the section titles.
- Signal red means "act": buttons and outbound links only.
- Flat map paper; no shadows anywhere.

## Colors

A map palette: pale paper, near-black ink, and three signal colours that each mean exactly one thing.

### Primary
- **Line Blue** (#1b3f94): the line itself, the name board, station codes, interchange and skill plaques, branch connectors, the terminus band, period labels, focus rings and link hover underlines. It is the colour of the route and of navigation.
- **Line Blue Deep** (#12306f): reserved darker step of the line blue; defined but not yet used on the shipped page.

### Secondary
- **Signal Red** (#e1251b): filled action buttons ("Me contacter", "M'écrire sur LinkedIn"). Nothing else.
- **Signal Red Deep** (#a9180f): button hover, and the text colour of outbound "Voir le site" links on paper, where the brighter red is too light for small text.

### Tertiary
- **Platform Yellow** (#ffcc1f): "now". The "Vous êtes ici" stop in the hero, the current station dot, the availability dot, and text selection. Never decoration.

### Neutral
- **Map Paper** (#f2f4f1): page ground and the sticky header.
- **Map Paper Deep** (#e4e8e3): quiet zones: takeaway notes, image placeholders, language-switch hover.
- **Planned Grey** (#c4cbc5): the stretch of line not yet travelled, and unreached branch connectors.
- **Ink** (#141414): text, station rings, chip outlines, header rule, footer ground, active language.
- **Ink Soft** (#424a45): secondary text: places, periods under hero stops, section intros, project descriptions.
- **White** (#ffffff): station dot fills, chip fills, and all type on blue or red.

### Named Rules
**The One Job Rule.** Blue is the line and navigation, red is action, yellow is "now". A colour never borrows another's job: no red headings, no yellow highlights, no blue buttons.

**The You-Are-Here Rule.** Platform yellow marks only the visitor's current position on Eric's line (today). One yellow stop per line.

## Typography

**Display Font:** Overpass (variable 100-900, self-hosted woff2, with Helvetica Neue, Arial)
**Body Font:** Overpass
**Label Font:** Overpass, weight 800, tabular numerals

**Character:** One signage family, after the Highway Gothic lineage: heavy and tight on boards, open and plain for reading. Hierarchy comes from weight and size, never from a second face.

### Hierarchy
- **Display** (900, clamp 3.25-6rem, 0.95, -0.035em): the name on the name board only. The role sits above it inside the same h1 at 700, clamp 1.0625-1.4375rem, in a pale blue tint.
- **Headline** (800, clamp 2-3.25rem, 1.1): section titles, always preceded by their station code. The terminus title runs larger (clamp 2.25-4.25rem, max 18ch).
- **Title** (800, clamp 1.5-2.125rem, 1.1): station names in the journey. Project names drop to 800 at 1.25rem.
- **Lead** (700, clamp 1.375-1.875rem, 1.35, max 34ch): the first paragraph of the presentation, spanning both columns.
- **Body** (400, 1.0625rem, 1.6): reading text, 60-65ch max. Intros at 1.1875rem in ink soft; tagline at clamp 1.1875-1.375rem.
- **Label** (800, 0.9375rem, +0.02em, tabular numerals): station periods in line blue, hero stop names (1.0625rem), plaques (1rem). Chips and tags at 700, 0.8125-0.875rem.

### Named Rules
**The Signage Weight Rule.** Wayfinding text (boards, plaques, codes, stop names, buttons) is 800 or 900; reading text is 400. Nothing in between except the lead and the role line at 700.

**The Sentence-Case Rule.** No uppercase tracking, no small-caps labels. Signs read in sentence case, like the line's station names.

## Layout

A single column hung off a left rail. Content max width 78rem, side gutter clamp(1.25rem, 4vw, 4rem). Every section indents its left padding by gutter + dot (2.5rem) + rail gap (clamp 1-2rem), so the line always has its lane in the margin and stations sit on it. Section vertical padding clamp(4rem, 9vw, 7rem) top, clamp(2rem, 4vw, 3rem) bottom; stations are separated by clamp(3rem, 7vw, 5rem).

The hero fills the first viewport (100svh minus the header): a two-column head (name board 1.35fr, tagline and actions 1fr) above a horizontal line of era stops in equal grid columns. Stops from the coding years onward drop 1.75rem, and the line chamfers down to meet them. The name board bleeds to the left edge of the screen like a platform band.

The presentation runs as two text columns (min 22rem). Interchanges lay out projects in an auto-fill grid (min 17rem). Skill families are one row each: plaque, then a continuous track of stops that wraps, with track ends trimmed at each row's first and last stop.

Breakpoints: below 60rem the hero head stacks; below 52rem the header nav wraps under the brand; below 44rem the hero line turns vertical, lifted stops flatten, and the whole line runs straight down.

### Named Rules
**The Lane Rule.** The left lane (gutter + dot + rail gap) belongs to the line. No content, image or band crosses it inside the line world.

## Elevation & Depth

Flat. There are no box-shadows anywhere in the system. Depth and grouping come from solid colour blocks (blue plaques and bands on paper), thick ink strokes (3px header rule, 3px image frames, 6px station rings), and the layering of the line under its dots. The one z-order rule: dots and section capsules sit above the line.

### Named Rules
**The Printed Map Rule.** Nothing lifts off the paper. If an element needs emphasis, give it a plaque or an ink ring, not a shadow.

## Shapes

Three shape families: the round stop (station dots and skill stops are circles; section-title stations are vertical capsules 1.5 dots tall), the pill (buttons, chips, tags, language switch, 999px), and the plaque (blue labels and quiet notes with a small 0.375rem corner; station codes at 0.25em). The name board is square on the bleed side and barely rounded (0.08em) on its free end. Lines are round-capped and round-joined; every change of direction in the line is a 45-degree chamfer, never a curve or a right angle.

Strokes have a fixed scale: line 1.125rem, branch 0.5rem, station ring 6px, skill-stop ring 4px, image frame and header rule 3px, chip outline 2px, tag outline 1.5px.

## Components

### Buttons
Round signal pills, confident and loud.
- **Shape:** full pill (999px), 3px border matching the fill.
- **Primary:** signal red fill, white 800 type at 1.0625rem, padding 0.85em 1.4em 0.75em, a trailing arrow icon at 1.1em.
- **Hover / Active:** fill and border deepen to signal red deep over 0.2s ease-out; active nudges down 1px. Focus is the global 3px line-blue outline, offset 3px.
- **Ghost:** transparent with a currentColor border, used on the blue terminus band next to the red button; hover adds a 12% white wash.

### Chips
- **Stack chips** (journey): white fill, 2px ink outline, pill, 700 at 0.875rem.
- **Project tags:** transparent, 1.5px ink outline, pill, 700 at 0.8125rem.
- Chips are labels, never interactive.

### Cards / Containers
There are no cards. A project ("interchange") is an unframed column: a 16:10 screenshot in a 3px ink frame with the plaque radius, name, description in ink soft, tags, and a "Voir le site" link in signal red deep with an outbound arrow. Hover scales the screenshot 1.03 over 0.6s inside its frame. The takeaway note is the only filled container: map paper deep, plaque radius, no border.

### Navigation
- **Header:** sticky on map paper with a 3px ink bottom rule. Brand as a small line-blue plaque; four nav entries each led by its station code (A1-A4) in 700 ink, hover underline 3px line blue.
- **Language switch:** a pill segmented control with a 2px ink outline; the current language is ink-filled with white text; hover is map paper deep.
- **Mobile:** nav wraps onto a second row under the brand; all entries stay visible.
- **Footer:** ink ground, pale grey text, white bold links.

### The Line (signature)
One SVG path behind the content, computed from real stop and dot positions: straight runs and 45-degree chamfers, 1.125rem stroke, round caps. Drawn twice: planned grey underneath, line blue on top, advancing with scroll to 60% of the viewport. Stations not yet reached have mid-grey rings and grey branches; reached ones ring in ink. Reduced motion: fully drawn, no tracking. No JavaScript: CSS pseudo-element rails draw straight blue segments. Hero stops enter with a 0.4rem rise, staggered 0.1s, ease-out cubic-bezier(0.16, 1, 0.3, 1).

### Station Dot and Section Station
White disc, 2.5rem, 6px ink ring. The current station is platform yellow, scaled 1.2. Section titles are stations too: a white capsule 2.5rem by 3.75rem with the same ring, centred on the rail beside the title.

### Interchange and Skill Plaques
Line-blue plaques with white 800 type, joined to the rail by a 0.5rem branch connector that spans the rail gap. Skill plaques are 2.25rem tall and lead a continuous 0.5rem track of small stops (1.1rem white discs, 4px ink ring), each skill name under its stop.

### Name Board
The h1: a line-blue band bleeding from the screen edge, the role in pale blue above the name in white 900 display type.

### Terminus Band
Full-bleed line-blue band closing the page, where the line ends. White station code (inverted), large headline, pale text, red primary and white ghost buttons.

### Contact Form
Sits on the terminus band, to the right of the headline (stacked below it under 60rem). No card: white fields directly on line blue, with a 3px line-blue-deep border and the plaque radius, labels in white 700 above each field. Focus on fields and buttons is a 3px platform-yellow outline (the usual line-blue outline would vanish on blue). The submit is the red primary pill; LinkedIn and GitHub become white ghost pills beside the headline. Status messages: platform-yellow plaque with ink text for success, white plaque with signal-red-deep text for errors, announced through `role="status"`.

### Short Pages
"Message sent" and 404 reuse the terminus band full height: a yellow "now" station dot, a large white headline, pale text, a red pill back to the home page.

## Do's and Don'ts

### Do:
- **Do** put every new piece of content on the line: a station, an interchange off a station, or a branch line, connected by a 0.5rem branch.
- **Do** keep the left lane (gutter + 2.5rem dot + rail gap) clear for the line in every section.
- **Do** turn the line only at 45 degrees, with round caps and joins, 1.125rem thick.
- **Do** lead section titles and nav entries with their station code (A1, A2...).
- **Do** use signal red deep (#a9180f) for red text on paper; reserve bright signal red for filled buttons.
- **Do** provide the no-JS rail and the reduced-motion fully-drawn line for any new stretch of line.

### Don't:
- **Don't** use blue, red or yellow outside their one job (line and navigation, action, now).
- **Don't** add shadows or lifted cards; information sits on the line.
- **Don't** show skills as percentages, bars or ratings; skills are stops on a branch line.
- **Don't** introduce a second typeface or uppercase tracked labels.
- **Don't** draw curves or right angles in the line.
