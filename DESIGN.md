---
name: Image Widget
description: A curated set of images, each a lanyard badge with a coloured band that names it, managed from an Android companion app.
colors:
  paper: "#f6f4ee"
  card-stock: "#ffffff"
  ink: "#14151a"
  slate: "#55565e"
  edge: "#cfcbbd"
  conference-navy: "#0b3d91"
  on-band: "#ffffff"
  navy-mist: "#dbe4f5"
  signal-red-deep: "#b3261e"
  launcher-black: "#111111"
  ink-ground: "#14151a"
  night-card: "#1d1f26"
  paper-ink: "#f1efe8"
  slate-dark: "#b4b4bb"
  edge-dark: "#3a3c46"
  badge-yellow: "#ffcf33"
  ink-on-yellow: "#14151a"
  night-mist: "#2c3550"
  dusk-danger: "#ffb4ab"
  launcher-black-dark: "#0b0b0d"
  band-red: "#d6402f"
  band-green: "#1e7b50"
  band-violet: "#6b3fa0"
typography:
  headline:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
  headline-sm:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: "30px"
  title:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
  label-bold:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
  action:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  body:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label-md:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  meta:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  caption:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  pill: "24px"
  sheet: "28px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  fab-primary:
    backgroundColor: "{colors.conference-navy}"
    textColor: "{colors.on-band}"
    typography: "{typography.action}"
    rounded: "{rounded.xl}"
    height: "56px"
    padding: "0 20px"
  fab-disabled:
    backgroundColor: "{colors.navy-mist}"
    textColor: "{colors.slate}"
    typography: "{typography.action}"
    rounded: "{rounded.xl}"
    height: "56px"
    padding: "0 20px"
  band-label:
    textColor: "{colors.on-band}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.sm}"
    height: "28px"
    padding: "0 10px"
  badge-row:
    backgroundColor: "{colors.card-stock}"
    rounded: "{rounded.lg}"
    padding: "8px"
  preview-card:
    backgroundColor: "{colors.card-stock}"
    rounded: "{rounded.lg}"
  preview-frame:
    backgroundColor: "{colors.launcher-black}"
    rounded: "{rounded.xl}"
    padding: "6px"
  segment:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 12px"
  segment-selected:
    backgroundColor: "{colors.navy-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    height: "48px"
  arrow-button:
    textColor: "{colors.on-band}"
    rounded: "{rounded.pill}"
    size: "48px"
  sheet:
    backgroundColor: "{colors.card-stock}"
    rounded: "{rounded.sheet}"
    padding: "12px 16px"
  text-field:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "0 12px"
---

# Design System: Image Widget

## Overview

**Creative North Star: "The Lanyard Badge"**

Every image in the set is a conference badge: white card stock, one thin ink-grey edge, a coloured band across the top that names the holder before anyone reads the face, and the image itself at its real aspect. The app is the place where a person picks, names, orders and swaps those badges, and it always shows the one the home-screen widget shows right now, so the preview comes before the list and every action sits next to the result it changes. It refuses the photo-grid-with-a-floating-button layout of a gallery app. The set is small (at most 10), so the screen is one column of badges rather than a grid of thumbnails.

The character is flat, bright and utilitarian. Paper and card stock carry the light scheme; ink-blue and night card carry the dark scheme, with the same five bands in both. Depth comes from edges and fills, not from shadow. Type is the Android system face in sharp weight steps: big bold names, small regular metadata. Nothing is decorated for its own sake, because the image and its band are the only things that need to be read at a glance.

The app is dense where a list needs to be scanned and generous where a thumb has to land: every tappable target is at least 48 dp, the add action and sheet rows are 56 dp, and the list rows are at least 88 dp tall.

**Key Characteristics:**
- One identity colour per image, shown as a filled label block, never as a stripe.
- Flat surfaces: 1 dp edges, no shadow on cards or rows.
- Single-column list with the live preview above it and the add action below.
- Roboto (Android system face) in bold names and regular meta; no letter-spacing, no uppercase.
- Light scheme on paper and white card stock; dark scheme on ink-blue ground with the same bands.

## Colors

A neutral paper-and-ink base carries five saturated role bands, one per image, and one navy accent that is also the add action. Dark mode swaps the accent to badge yellow and keeps the bands.

### Primary
- **Conference Navy** (#0b3d91): The add action fill in the light scheme and the navy band. It is the only accent in the light scheme. In dark mode the primary becomes Badge Yellow (#ffcf33) with Ink On Yellow text.
- **Badge Yellow** (#ffcf33): The dark-scheme primary and the yellow band. Text on it is Ink On Yellow (#14151a), never white.

### Secondary (role bands)
- **Signal Red** (#d6402f, `band-red`): A role band. White label text.
- **Field Green** (#1e7b50, `band-green`): A role band. White label text.
- **Violet Lanyard** (#6b3fa0, `band-violet`): A role band. White label text.
- Bands are picked per image in the action sheet; the default band is assigned automatically and the user can change it.

### Tertiary
- **Signal Red Deep** (#b3261e, `signal-red-deep`): Destructive action text (remove) in the light scheme. **Dusk Danger** (#ffb4ab, `dusk-danger`) is its dark-scheme counterpart.

### Neutral
- **Paper** (#f6f4ee, `paper`): The light-scheme screen ground.
- **Card Stock** (#ffffff, `card-stock`): Badge cards, rows, the preview card and the action sheet surface. In dark mode these take Night Card (#1d1f26).
- **Ink** (#14151a, `ink`): Primary text, the showing-badge border and the selected-segment check.
- **Slate** (#55565e, `slate`): Secondary text, meta lines and field labels.
- **Edge** (#cfcbbd, `edge`): The 1 dp outline on every card, row, field and segment.
- **Navy Mist** (#dbe4f5, `navy-mist`): Selected-segment fill, nav indicator, disabled add-action fill and the ripple wash.
- **Ink Ground** (#14151a, `ink-ground`), **Night Card** (#1d1f26, `night-card`), **Paper Ink** (#f1efe8, `paper-ink`), **Slate Dark** (#b4b4bb, `slate-dark`), **Edge Dark** (#3a3c46, `edge-dark`), **Night Mist** (#2c3550, `night-mist`): the dark-scheme ground, surface, text, secondary text, edge and selection.
- **Launcher Black** (#111111, `launcher-black`; #0b0b0d `launcher-black-dark` in dark): The backdrop behind every image, so the widget frame reads the same way in both schemes.

### Named Rules
**The One Band Rule.** Each image has exactly one band colour. The same band fills its label in the list and the header of the preview, and it is the only colour that names that image.

**The Band Text Rule.** Text on a band is white, except on Badge Yellow, where it is Ink On Yellow. No band carries grey or tinted text.

## Typography

**Display Font:** Roboto (the Android system face; no font family is set in code, so the device default applies). Fallback: system sans-serif.
**Body Font:** Roboto, same.
**Label/Mono Font:** none; there is no monospace or display face.

**Character:** One family, sharp weight steps. Weight carries hierarchy: 700 for names, 600 for the single action label, 400 for metadata. Size and weight change; tracking and case never do.

### Hierarchy
- **Headline** (700, 28px, default line height): The screen title "My set" in the top block.
- **Headline Small** (700, 24px, 30px line height): The empty-state title.
- **Title** (700, 18px): The name in the preview band header; one line, truncated.
- **Label Bold** (700, 15px): The name inside a band label on a list row; one line, truncated.
- **Action** (600, 15px): The extended add button label.
- **Body** (400, 16px, 24px line height): Empty-state steps and the name field in the action sheet.
- **Body Small** (400, 14px, 20px line height): The "N of 10" subtitle and the full-set note.
- **Label Medium** (500, 14px): Segment labels (Wide, Tall, Tiny) and the position text in the preview header.
- **Meta** (400, 13px): The row metadata line ("2. 533×960 · 12 KB") and field labels, which are 500.
- **Caption** (400, 12px): Navigation labels and the "Powered by HagiCode" footer. The selected nav label is 700.

### Named Rules
**The Sharp Steps Rule.** Hierarchy comes from size and weight only. No letter-spacing and no uppercase appear anywhere in the build; a new label that needs emphasis takes a heavier weight, not a tracked capital.

## Layout

A single scrolling column with 16 dp side padding and a 16 dp gap between blocks (preview, list, note). The list rows sit 8 dp apart. Inside the preview card the stage has 12 dp padding and the widget frame has 6 dp padding. Spacing observed in the build falls on the 4, 8, 12, 16 and 24 dp steps.

The top block sits below the status-bar inset plus 8 dp, with a 12 dp bottom gap, and the subtitle sits 2 dp under the title. The bottom navigation bar is 80 dp plus the bottom inset. The extended add button sits 16 dp above the navigation bar and 16 dp from the right edge. The scroll content reserves 104 dp at the bottom so the last row is not hidden behind the button.

Touch targets: 48 dp minimum for every tappable element (navigation destinations, arrow buttons, the row action button, segments, snackbar action); 56 dp for the add button, the sheet action rows and the colour-swatch touch area. A list row is at least 88 dp tall.

Image sizes in the preview are fixed per layout: Wide is 148 dp tall across the full width, Tall is 232 dp tall with the arrows stacked under the picture, and Tiny is 112 dp by 112 dp. The layout is chosen by the user with the segment switch, not by the screen width; the list stays one column at every width.

Edge-to-edge: the top block and the navigation bar take the device insets rather than fixed padding.

## Elevation & Depth

Tonal and outline depth, not shadow. Cards, rows, the preview card, text fields and segments rest on a 1 dp Edge outline over Paper or Card Stock. The showing badge is marked by a 2 dp Ink border instead of a change in fill. The extended add button is the one floating object and carries the platform elevation of 3 dp, the only shadow in the build.

### Shadow Vocabulary
- **Floating action lift** (Android elevation: 3): The extended add button only, so it reads as the one thing that floats above the list.

### Named Rules
**The Outline Not Shadow Rule.** Surfaces rest on a 1 dp edge line. The add button is the only object that lifts, and no other control takes a shadow.

## Shapes

Rounded rectangles with a small, fixed radius scale. The steps are 6 dp for band labels, 8 dp for thumbnails and text fields, 12 dp for badge cards, rows and the preview card, 16 dp for the widget frame and the add button, 24 dp (pill) for segments and the round arrow buttons, and 28 dp for the top corners of the action sheet. Nested shapes follow the rule of outer radius minus padding: the picture inside the 16 dp frame with 6 dp padding is 10 dp.

The silhouette is a badge: a near-square card with a coloured label block inside it. Images keep their aspect ratio inside the frame (contain), and the frame is the one place where a picture sits on black.

### Named Rules
**The Badge Corner Rule.** Badge cards are 12 dp everywhere. Corners go to 16 dp only on the widget frame and the add button, and to pill or 28 dp only on controls and the sheet.

## Components

Each component is a band, a card or a control. The band is the identity; the card is the carrier; the control is the verb.

### Buttons
- **Shape:** Extended, 16 dp radius (`xl`), 56 dp minimum height, 20 dp horizontal padding, 12 dp gap between the plus glyph and the label.
- **Primary:** Conference Navy fill with white `Action` text (15px, 600) in the light scheme; Badge Yellow fill with Ink On Yellow text in the dark scheme.
- **Disabled:** Navy Mist fill with Slate text when the set is full. The label switches to "Add images" only when the set has images; with no images it reads "Choose images".
- **Busy:** The plus glyph is replaced by an activity indicator in the label colour; the button is not pressable while busy.
- **Hover / Focus:** Pressable feedback is the platform default; no custom hover or focus treatment is defined.
- **Row action:** The three-dot action on a row is a 48 dp target with a muted glyph; it opens the action sheet.

### Band Label
- **Shape:** 6 dp radius, 28 dp minimum height, 10 dp horizontal padding, single line truncated.
- **Colour:** Filled with the image's band; text is Label Bold (15px, 700) in the band's on-colour (white, or Ink On Yellow on yellow).
- **Placement:** The first line of a row body, and the header of the preview card. This is the signature move of the build.

### Badge Row (list item)
- **Shape:** 12 dp radius, minimum 88 dp tall, 8 dp padding, 12 dp gap between thumbnail, text and action.
- **Surface:** Card Stock fill with a 1 dp Edge outline. The showing badge changes to a 2 dp Ink outline and adds a "Showing on the widget" line in 13px, 600.
- **Thumbnail:** 72 by 72 dp, 8 dp radius, Launcher Black backdrop, image in contain mode.
- **Body:** Band label, then a Meta line in Slate: position, pixel size and kilobytes.
- **States:** Pressed uses a Navy Mist ripple.

### Preview Card
- **Shape:** Card Stock, 12 dp radius, 1 dp Edge outline, no shadow.
- **Header:** Full-width band, minimum 48 dp tall, with the name in Title (18px, 700) and the "N of M" position in Label Medium (14px, 500), both in the band's on-colour.
- **Stage:** 12 dp padding, Launcher Black frame with 16 dp radius and 6 dp padding; `<` and `>` are 48 dp round targets with white glyphs, pressed to a 16 percent white wash. Tiny layout uses 20 dp glyphs, the others 26 dp.
- **Layout switch:** Three 48 dp pill segments (Wide, Tall, Tiny) with a 1 dp Edge outline. The selected segment fills with Navy Mist and shows a check glyph.

### Action Sheet
- **Shape:** Card Stock sheet with 28 dp top corners, 12 dp top padding and 16 dp side padding; a 32 by 4 dp handle in Edge colour, 2 dp radius.
- **Name field:** Slate Label Medium (13px, 500) above a 52 dp field with 8 dp radius, 1 dp Edge outline, 16px text and a 40-character limit.
- **Band swatches:** Five 40 dp circles inside 56 dp touch areas. The selected swatch has a 3 dp Ink ring and a check glyph in the on-colour.
- **Actions:** Rows of at least 56 dp with 16px text in Ink (500); the remove action is in the danger colour. Move up and move down are disabled (38 percent opacity) at the ends of the set.

### Scan Window
- **Shape:** 12 dp radius, 1 dp Edge outline, Launcher Black fill, no shadow; as wide as the content and at most 34 percent of the screen tall.
- **Corner marks:** Four 32 dp round-cap marks in Badge Yellow, 3 dp stroke, inset 16 dp. They frame the view; the camera reads the whole window.
- **Torch:** A 48 dp, 12 dp radius button centred at the bottom edge, 72 percent Ink fill with a white bolt; on, it fills Badge Yellow with an Ink bolt.
- **Without the camera:** The window becomes a Card Stock panel with one sentence of reason and one pill action (Allow camera, Open settings or Try again).

### Ink Label and Result Badge
- **Ink Label:** Same geometry as the Band Label (6 dp radius, 28 dp minimum height) but filled with Ink and carrying the ground colour as text. Scanned items wear it, never a band: bands belong to the user's own images.
- **Result Badge:** Card Stock, 12 dp radius, 1 dp Edge outline, 12 dp padding. Ink Label with the host (the part the system really opens, after any `name@`), the full content in Body, then 48 dp pill actions. A link holds for 1.5 seconds under the label "Opening host" with a Cancel action before it opens.
- **Scan History Row:** 80 dp minimum, Ink Label, one content line, a Caption-size age line, and a 48 dp delete target. Newest first, at most ten; Clear all sits beside the "Recent scans" title in the danger colour.

### Navigation
- **Style:** Card Stock bar with a 1 dp Edge top line, 80 dp plus bottom inset. Two destinations: Set and Scan; system Back on Scan returns to Set.
- **Typography:** Caption (12px, 400) labels; the active label is 700 in Ink, the other is Slate.
- **States:** The active destination sits on a 64 by 32 dp pill indicator filled with Navy Mist; pressed lowers the item to 70 percent opacity (no ripple, which squared the pill on this device).

## Do's and Don'ts

### Do:
- **Do** fill each image's band with its colour and repeat the same band in the list label and the preview header.
- **Do** keep every tappable element at 48 dp or more, and the add button and sheet rows at 56 dp.
- **Do** keep images at their real aspect ratio (contain) on the Launcher Black frame, unfiltered and untinted.
- **Do** use the Android system face (Roboto) at the sizes in the hierarchy; set weight, not tracking or case, for emphasis.
- **Do** give cards and rows a 1 dp Edge outline and let the showing badge change its outline to 2 dp Ink.
- **Do** show the "Powered by HagiCode" line at Caption size in the app footer only.

### Don't:
- **Don't** replace a band fill with an edge stripe or a coloured left border.
- **Don't** put letter-spacing or all-capitals on a label, a kicker or a button.
- **Don't** put shadows on cards, rows or the preview card; the add button's platform lift is the only exception.
- **Don't** use a brand typeface; the build deliberately takes the system face.
- **Don't** put the "Powered by HagiCode" attribution on the widget.
- **Don't** filter, tint or crop an image to fit the band or the frame.
