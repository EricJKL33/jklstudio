---
name: Eric Gicquel
description: A web developer's CV drawn as one transit line, from first job to "you are here".
colors:
  line-blue: "#1b3f94"
  line-blue-deep: "#12306f"
  signal-red: "#c4402f"
  signal-red-deep: "#a5251a"
  platform-yellow: "#ffcc1f"
  map-paper: "#f2f4f1"
  map-paper-deep: "#e6eaf2"
  tint: "#e8eefa"
  stroke: "#141414"
  planned-grey: "#c4cbc5"
  ink: "#1c2333"
  ink-soft: "#4a5263"
  white: "#ffffff"
  on-line: "#e6ebf7"
  on-line-soft: "#d4dcf0"
typography:
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.25rem, 9.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 2.6vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\" 1"
rounded:
  plaque: "0.75rem"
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
    padding: "0.28em 0.4em 0"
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
    backgroundColor: "{colors.tint}"
    textColor: "{colors.line-blue-deep}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.65rem 0.08rem"
  takeaway-note:
    backgroundColor: "{colors.tint}"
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

The system is wayfinding signage, not editorial decoration. Colour is strictly economical: each hue has one job and is never borrowed for another. Type is a single signage face (Overpass) used heavy for boards and plaques and plain for reading. Depth comes from black rings, thick strokes and solid colour blocks; one soft shadow is allowed on photos only.

The line is alive with scroll: the full route is laid in planned grey, and the blue travelled stroke advances to a point 60% down the viewport; stations keep their black ring throughout, only the line colour shows progress. With reduced motion the line is fully drawn and blue; without JavaScript, CSS rails draw a straight blue line.

**Key Characteristics:**
- One continuous line, 1.125rem thick, built from straight runs and 45-degree chamfers, drawn from real DOM positions.
- White station dots ringed in 4px black (Eric's choice); the current position alone is platform yellow.
- Line-blue plaques and boards carry white wayfinding type; station codes (A1-A4) are addresses shared by the nav and the section titles.
- Signal red means "act": buttons and outbound links only.
- Each career domain is a coloured line of the network (Création, Technique, Code, Service, Transmettre, Chemin de vie), shown in a legend; colour always doubles a text label.
- Flat map paper; one soft shadow on photos (portrait, project screenshots), nothing else lifts.

## Colors

A map palette: pale paper, near-black ink, and three signal colours that each mean exactly one thing.

### Primary
- **Line Blue** (#1b3f94): the line itself, the name board, station codes, interchange and skill plaques, branch connectors, the terminus band, period labels, focus rings and link hover underlines. It is the colour of the route and of navigation.
- **Line Blue Deep** (#12306f): the darker step of the line blue: footer ground, text of the current language, chip text when a station has no domain.

### Secondary
- **Signal Red** (#c4402f, desaturated in the « quieter » pass): filled action buttons ("Me contacter", "M'écrire sur LinkedIn"). Nothing else.
- **Signal Red Deep** (#a5251a): button hover, and the text colour of outbound "Voir le site" links on paper, where the brighter red is too light for small text.

### Tertiary
- **Platform Yellow** (#ffcc1f): "now". The "Vous êtes ici" stop in the hero, the current station dot, the availability dot, and text selection. Never decoration.

### Domain lines (the network)
Like the lines of a real metro map, each domain of Eric's career has its own colour. Defined in OKLCH in `BaseLayout.astro` (`--l-*`), assigned per station and per skill family in `src/data/content.ts` (`colors` / `color` fields). Each line has a fill (station dots, tracks, connectors, legend), an ink (period labels, plaques under white text, tags; AA ≥ 5.9:1 on paper, white on it ≥ 6.5:1) and a tint (takeaway box and tag backgrounds).
- **Création** fuchsia oklch(0.64 0.21 345): music and composition. Meant to carry over to the future creative space.
- **Technique** three warm shades: amber oklch(0.77 0.12 64) sound (pulled toward orange so it never reads as the yellow "now"), orange oklch(0.67 0.155 46) electrics, brick oklch(0.55 0.115 38) maintenance.
- **Code** three violets: lilac oklch(0.78 0.09 302) training, violet oklch(0.62 0.145 300) internship, deep violet oklch(0.47 0.16 296) agency.
- **Service et relation client** sky blue oklch(0.78 0.09 235).
- **Transmettre** turquoise oklch(0.72 0.11 196): the sea, teaching sailing.
- **Chemin de vie** green oklch(0.68 0.13 148): travel and volunteering.
- A station with two domains has its dot split in half (left = first colour). Its tint takes the first colour; the period line names both domains, each in its own ink ("2010 – 2012 · Création · Technique"). Skill families use the middle shade of their line.

### Neutral
- **Map Paper** (#f2f4f1): page ground and the sticky header.
- **Map Paper Deep** (#e6eaf2): quiet zones: image placeholders, scrollbar track.
- **Tint** (#e8eefa): ground of chips, tags and takeaway notes when no domain colour applies.
- **On Line** (#e6ebf7, `--on-line`) and **On Line Soft** (#d4dcf0, `--on-line-soft`): running and secondary text on line blue or line blue deep. No other pale blue for text.
- **Planned Grey** (#c4cbc5): the stretch of line not yet travelled, and unreached branch connectors.
- **Ink** (#1c2333): text, a very dark night blue, softer than black.
- **Stroke** (#141414): the black ring of every station, skill stop and the yellow dots.
- **Ink Soft** (#4a5263): secondary text: places, periods under hero stops, section intros, project descriptions.
- **White** (#ffffff): station dot fills, form fields, and strong type on blue or red.

### Named Rules
**The One Job Rule.** Blue is the main line and navigation, red is action, yellow is "now", and each domain colour marks only its own domain. A colour never borrows another's job: no red headings, no yellow highlights, no blue buttons, no domain colour used as decoration.

**The You-Are-Here Rule.** Platform yellow marks only the visitor's current position on Eric's line (today). One yellow stop per line.

## Typography

**Display Font:** Overpass (variable 100-900, self-hosted woff2, with Helvetica Neue, Arial)
**Body Font:** Overpass
**Label Font:** Overpass, weight 700, tabular numerals

**Character:** One signage family, after the Highway Gothic lineage: heavy and tight on boards, open and plain for reading. Hierarchy comes from weight and size, never from a second face.

### Hierarchy
- **Display** (800, clamp 3.25-6rem, 0.95, -0.035em): the name on the name board only. The role sits above it inside the same h1 at 700, clamp 1.0625-1.4375rem, in On Line.
- **Headline** (700, clamp 2-3.25rem, 1.1): section titles, always preceded by their station code. The terminus title runs larger (clamp 2.25-4.25rem, max 18ch).
- **Title** (700, clamp 1.5-2.125rem, 1.1): station names in the journey. Project names are 700 at 1.25rem.
- **Lead** (600, clamp 1.375-1.875rem, 1.4, max 34ch): the first paragraph of the presentation, spanning both columns.
- **Body** (400, 1.0625rem, 1.6): reading text, 60-65ch max. Intros at 1.1875rem in ink soft; tagline at clamp 1.1875-1.375rem.
- **Label** (700, 0.9375rem, +0.02em, tabular numerals): station periods in line blue, hero stop names (1.0625rem), plaques (1rem). Chips, tags and dates use the same 0.9375rem; only the hero dates stay at 0.875rem from 44rem up (0.75rem on tablets), where nine stops share one row.

### Named Rules
**The Signage Weight Rule.** Wayfinding text (plaques, codes, stop names, titles, buttons) is 700; the name board alone is 800; reading text is 400. Between the two, 600 is for the menu, the language switch, chips, places and the lead.

**The Sentence-Case Rule.** No uppercase tracking, no small-caps labels. Signs read in sentence case, like the line's station names. One exception, on purpose: the two season labels of the sailing and electrics station ("L'ÉTÉ", "L'HIVER").

## Layout

A single column hung off a left rail. Content max width 78rem, side gutter clamp(1.25rem, 4vw, 4rem). Every section indents its left padding by gutter + dot (2.5rem) + rail gap (clamp 1-2rem), so the line always has its lane in the margin and stations sit on it. Section vertical padding clamp(4rem, 9vw, 7rem) top, clamp(2rem, 4vw, 3rem) bottom; stations are separated by clamp(3rem, 7vw, 5rem).

The hero fills the first viewport (100svh minus the header): a two-column head (name board 1.35fr, tagline and actions 1fr) above a horizontal line of era stops in equal grid columns. Stops from the coding years onward drop 1.75rem, and the line chamfers down to meet them. The name board bleeds to the left edge of the screen like a platform band.

The presentation runs as two text columns (min 22rem). Interchanges lay out projects in an auto-fill grid (min 17rem). Skill families are one row each on wide screens: plaque, then a continuous track of stops. Below 60rem each family becomes a short vertical branch: the plaque, then its stops one under the other on a vertical track, so no stop is ever left without a track.

Breakpoints: below 60rem the hero head stacks (portrait left, tagline and button right on tablet; no forced full-height hero) and skills turn vertical; below 66rem the header nav becomes one horizontally scrolling row under the brand; below 44rem the hero line turns vertical with 2rem stops, name and period on one line, and the whole line runs straight down; below 36rem the brand row scrolls away and only the nav row stays pinned.

In the skills map, each family has its own small train (one per row): it leaves the plaque when the main train arrives, colours the track, reveals each stop's name as it passes, then fades out at the end of the line. It runs once per page load; afterwards the map stays still and lit, even when scrolling back. Top speed 850 px/s, it brakes at the end. With reduced motion there are no small trains, only the fixed track.

The woven pattern behind the hero is the only moving ground. It sits in an oversized layer inside a clipped frame: it settles from 1.12 to 1 during the opening trip (4 s), then drifts 7rem over the first screen of scroll (CSS scroll timeline, `translate` only). Still with reduced motion or without support. No other section gets a moving background.

### Named Rules
**The Lane Rule.** The left lane (gutter + dot + rail gap) belongs to the line. No content, image or band crosses it inside the line world.

## Elevation & Depth

Flat, with one exception: a single soft shadow (`--shadow`) under photos (portrait, project screenshots). Depth and grouping come from solid colour blocks (blue plaques and bands on paper), thick ink strokes (1px hairline header rule, 4px station rings), and the layering of the line under its dots. The one z-order rule: dots and section capsules sit above the line.

### Named Rules
**The Printed Map Rule.** Nothing lifts off the paper except photos, by one soft shadow. If an element needs emphasis, give it a plaque or an ink ring, not a shadow.

## Shapes

Three shape families: the round stop (station dots and skill stops are circles; section-title stations are vertical capsules 1.5 dots tall), the pill (buttons, chips, tags, language switch, 999px), and the plaque (blue labels and quiet notes with a 0.75rem corner; station codes at 0.25em). The name board is square on the bleed side and barely rounded (0.08em) on its free end. Lines are round-capped and round-joined; every change of direction in the line is a 45-degree chamfer, never a curve or a right angle.

Strokes have a fixed scale: line 1.125rem, branch 0.5rem, station ring 4px, skill-stop ring 3px, header hairline 1px, button border 2px, language switch 2px, takeaway outline 1.5px. Chips and tags have no outline.

## Components

### Buttons
Round signal pills, confident and loud.
- **Shape:** full pill (999px), 2px border matching the fill.
- **Primary:** signal red fill, white 700 type at 1.0625rem, padding 0.85em 1.4em 0.75em, a trailing arrow icon at 1.1em.
- **Hover / Active:** fill and border deepen to signal red deep over 0.2s ease-out; active nudges down 1px. Focus: see Keyboard Focus.
- **Ghost:** transparent with a currentColor border, used on the blue terminus band next to the red button; hover adds a 12% white wash.

### Keyboard Focus
A 3px outline, offset 3px, that must always sit on a ground it contrasts with.
- **On paper:** line blue (the global rule).
- **On line blue** (terminus band, short pages, footer): platform yellow, for every link, field and button.
- **On a coloured plaque that is a link:** the outline goes around the whole plaque, on the paper, never around the text inside it.
- **Between blue neighbours** (language switch): a 3px paper ring separates the outline from them.
- Never put `overflow: hidden` on a parent of a link or button: it cuts the outline. Automatic checkers do not see it, so press Tab and look.

### Chips
- **Stack chips** (journey) and **project tags:** the tint of the station's domain as fill, its ink as text, no outline, pill, 600 at 0.9375rem.
- Chips are labels, never interactive.

### Cards / Containers
There are no cards. A project ("interchange") is an unframed column: a 16:10 screenshot with the plaque radius and the soft photo shadow, no frame, name, description in ink soft, tags, and a "Voir le site" link in signal red deep with an outbound arrow. Hover scales the screenshot 1.03 over 0.6s inside its box. The takeaway note is the only filled container: domain tint, plaque radius, 1.5px outline mixed from the domain colour and its ink.

### Navigation
- **Header:** sticky on map paper with a 1px hairline bottom rule. The entry of the section being read is underlined in line blue (aria-current). Brand as a small line-blue plaque; four nav entries each led by its station code (A1-A4) in 600 ink, hover underline 3px line blue.
- **Language switch:** a line-blue pill with a 2px hairline outline. Each language carries its flag under a line-blue veil (0.9, 0.76 on hover) with white letters; the current one shows its flag in full colour with line-blue-deep letters.
- **Mobile:** on phones (under 36rem) the nav is one row under the brand, without the station codes, so all four entries fit on screen. Tap targets are 44px high.
- **Footer:** line-blue-deep ground, On Line Soft text, white bold links. Always at the bottom of the screen, even on short pages.

### The Line (signature)
One SVG path behind the content, computed from real stop and dot positions: straight runs and 45-degree chamfers, 1.125rem stroke, round caps. Drawn twice: planned grey underneath, line blue on top, advancing with scroll to 60% of the viewport. Stations keep their black ring whether reached or not; unreached branch connectors (interchanges and skill plaques) are planned grey. Reduced motion: fully drawn, no tracking. No JavaScript: CSS pseudo-element rails draw straight blue segments. Hero stops enter with a 0.4rem rise, staggered 0.1s, ease-out cubic-bezier(0.16, 1, 0.3, 1).

### Line Map (journey, desktop)
A sticky panel in the right column of A2, from 72rem wide and 44rem tall (hidden below, and in print). Title: the A2 station code and "Plan de la ligne". Every station is a link: a 1.1rem stop (domain fill, 3px black ring; today in platform yellow), the short name (700, 0.9375rem) and the period (700, 0.9375rem, line height 1.3 so that the panel fits a 44rem tall window, ink soft). A 0.5rem track joins the stops: line blue up to the station being read, planned grey after. The station being read (last dot above 60% of the viewport, also with reduced motion) gets `aria-current="location"` and becomes a line-blue plaque with white type. Without JavaScript the whole track is blue.

### Station Pictograms (journey)
One small line drawing per station (`StationPicto.astro`), on a 96 × 96 grid: 4-unit stroke, round caps and joins. Stroke in the domain ink, one or two areas filled with the domain colour or its tint; a split station uses both of its colours (notes in fuchsia, faders in amber). Placed beside the title on phones (3.75rem) and tablets (4.5rem), and in the free space right of the text from 60rem (7rem), level with the description so that a long title never crosses it.
The drawing is complete in planned grey from the start. When the train reaches the station, the stroke redraws in colour (0.6s), the fills follow, then the object makes one gesture that belongs to it: the boat leans, the needle climbs, the sun rises, the faders cross. About 2 seconds in all, once. Hover or tap replays the gesture. Reduced motion, no JavaScript and print: the coloured drawing, still. Decorative (`aria-hidden`): the title says everything in words.

### On-board Display (journey, phone and tablet)
Where the line map has no room, a thin line-blue strip slides out from under the menu during A2 only, like the display inside a metro car: a dot in the station's colour, the station's short name, its dates, and one tick per station (white once passed). When the next station is close, it announces "Prochain arrêt : …" without the dates. The name flips like the split-flap board. Fixed height, never interactive, `aria-hidden`, hidden on a phone held sideways. Reduced motion: the text changes without flipping.

### The Train (progress head)
A small metro car (52×30, plaque radius, black 3px stroke, white window, yellow headlight) rides the line. It runs the opening trip, then stays at the tip of the blue stroke as the reader scrolls, nose at the tip, catching up with a short exponential ease (about 120ms) and turning smoothly through the chamfers. It only shows once past "Vous êtes ici", so it never parks on the yellow stop. Its livery is the colour of the last station or skill family reached (body = first domain, stripe = second domain on split stations), fading over 0.6s. Scaled 0.8 under 60rem. Reduced motion: no train.

### Terminus Station and Arrival (the one authored moment)
The line ends on a terminus station below the skills: a vertical oval like the section stations (1.25 × 1.9 station size), black 4px ring, filled with a six-sector conic gradient of the domain lines (middle shades) around a white oval core with a 3px black ring that fills with the "now" yellow from the bottom when the train arrives (0.9s, instant in reduced motion) and stays yellow. The contact band starts at the station centre: the station sits astride the band edge, drawn above it. All lines meet there. It is shown only when the SVG line is drawn (no-JS keeps the CSS rails).
Until the train reaches it, the contact section waits: transparent background (paper shows through), its blue layer (`::before`) clipped to a zero circle, every item (title, text, buttons, form fields) at opacity 0. The content stays in the DOM, never `display: none` or `aria-hidden`.
When the train enters the station (once per page load; reloading replays it): the station pops (scale 1.2), the train brakes with a flashing headlight, six rings in the domain colours ripple out (90ms stagger, 0.7 reach on small screens), the blue floods the section from the station centre (clip-path circle, 1.1s, cubic-bezier(.65,0,.35,1)), then the items fade and rise in reading order (0.6s, delay 0.35s + 0.08s each); the title only fades, its movement being the word flip. The filling state is removed after 2s.
Fallbacks show the section at once: reduced motion, arriving on `#contact`, a click on any `#contact` link (menu, "Me contacter"), keyboard focus entering the section, and a safety net when the section is already 70% up the viewport. Rings and train never take pointer events. Reduced motion: rings appear in place and fade, nothing moves.

### Interchange and Skill Plaques
Plaques in the domain ink (line blue by default) with white 700 type, joined to the rail by a 0.5rem branch connector that spans the rail gap. Skill plaques are 2.25rem tall and lead a continuous 0.5rem track of small stops (1.1rem white discs, 3px black ring), each skill name under its stop (beside it in the vertical small-screen form).

### Logo
A J, a K and an L sharing two upright strokes. The hook of the J and the foot of the L draw a hull, the arms of the K two sails: a private wink, never explained nor animated on the page. It reads as a monogram. One flat colour, ink (white on dark). Strokes 24 units thick on a 248-unit square, 14 units between the two uprights.
- **Header:** 2.6rem wide, left of the name plaque, empty `alt` since the name follows. The name dominates: "JKL" does not match Eric's initials. Hidden under 22rem.
- **Browser tab:** its own drawing (`public/favicon.svg`), thicker, on a 16-unit grid, so that every stroke is 2 full pixels and every gap 1 pixel at 16px. Use it under 32px.
- **iPhone icon:** white mark, 66% of an opaque ink square.
- **Never:** line blue, a frame, a metro sign, or the arms of the K detached from the upright.

### Name Board
The h1: a line-blue band bleeding from the screen edge, the role in pale blue above the name in white 800 display type.

### Terminus Band
Full-bleed line-blue band closing the page, where the line ends. White station code (inverted), large headline, pale text, red primary and white ghost buttons.

### Contact Form
Sits on the terminus band, to the right of the headline (stacked below it under 60rem). No card: white fields directly on line blue, with the plaque radius and a 2px transparent border that turns ink on focus, labels in white 700 above each field. The submit is the red primary pill; LinkedIn and GitHub become white ghost pills beside the headline. Status messages: platform-yellow plaque with ink text for success, white plaque with signal-red-deep text for errors, announced through `role="status"`. The page scrolls just enough to show the answer: on phones it lands below the button, often under the edge of the screen.

### Short Pages
"Message sent" and 404 reuse the terminus band full height: a yellow "now" station dot, a large white headline, pale text, a red pill back to the home page.

## Do's and Don'ts

### Do:
- **Do** put every new piece of content on the line: a station, an interchange off a station, or a branch line, connected by a 0.5rem branch.
- **Do** keep the left lane (gutter + 2.5rem dot + rail gap) clear for the line in every section.
- **Do** turn the line only at 45 degrees, with round caps and joins, 1.125rem thick.
- **Do** lead section titles and nav entries with their station code (A1, A2...), except in the phone nav, where space goes to the words.
- **Do** let ambient motion end within 5 seconds; only scrolling may keep things moving.
- **Do** use signal red deep (#a5251a) for red text on paper; reserve bright signal red for filled buttons.
- **Do** provide the no-JS rail and the reduced-motion fully-drawn line for any new stretch of line.

### Don't:
- **Don't** use blue, red, yellow or a domain colour outside its one job (line and navigation, action, now, its domain).
- **Don't** let a domain colour be the only information: the legend, the period and the title always say it in words.
- **Don't** add shadows or lifted cards; information sits on the line.
- **Don't** show skills as percentages, bars or ratings; skills are stops on a branch line.
- **Don't** introduce a second typeface or uppercase tracked labels.
- **Don't** draw curves or right angles in the line.
