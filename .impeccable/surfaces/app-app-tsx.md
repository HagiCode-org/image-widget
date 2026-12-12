---
version: 1
slug: "app-app-tsx"
primary_target: "app/App.tsx"
related_targets: []
---

# Image set manager (companion app main screen)

Scope: the Android app's main screen, `app/App.tsx`. Visitor mode: Operate. Platform: android (Material 3 structure and controls).

Audience and task: a person who must show a specific image in person (QR code, card, poster) and keeps 2-5 of them, at most 10, on a home-screen widget. Here they pick, name, order, replace and remove images and see what the widget shows. Success: first setup in about a minute; a later swap in a few taps; every action sits next to the widget preview that proves its result.

Constraints: Material 3 components and system Back; 48 dp targets; edge-to-edge insets; dark theme is a first-class scheme; images keep their aspect ratio and are never filtered. "Powered by HagiCode" appears in the app only, quietly, never on the widget. Scanning is a disabled placeholder destination. No drag library: reorder is by explicit move actions (drag is an open follow-up). Widget visuals are out of scope.

Unresolved: where the band colour comes from by default (assigned automatically, user can change), whether the band also appears on the widget, final product name, store listing, localization beyond en and zh.

## Direction contract

THESIS: Each image is a lanyard badge you can flash at once, and a coloured band names it before you read it. It refuses the photo-grid-with-FAB arrangement of every gallery app.

OWN-WORLD: White card stock (paper `#f6f4ee`, ink `#14151a`), conference navy `#0b3d91`, badge yellow `#ffcf33`, signal red `#d6402f`, plus green `#1e7b50` and violet `#6b3fa0` as the five role bands. A band is a filled label block carrying the image's name, never an edge stripe. Cards are square-ish, 12 dp radius, one border, no shadow. Roboto in sharp weight steps: large bold names, small regular meta. Dark scheme: ink-blue ground `#14151a`, surface `#1d1f26`, same bands.

STORY: The visitor sees the badge the widget shows right now, understands the order of the set from the list below, changes it with one tap on a row's actions, and watches the preview answer. Empty, they are told two steps: choose images, add the widget to the home screen.

FIRST VIEWPORT: Top app bar "My set" with "4 of 10". Below it the widget preview as a badge: a band header with the image's name and its position, the image at its real aspect, and `<` `>` controls, with a Wide / Tall / Tiny switch under it. Then the list of badges, one row each: thumbnail, band label with name, size and weight line, one actions button. One extended FAB "Add images" bottom right above the navigation bar (Set, Scan: soon). The signature move: the band label, repeated in the preview header and the list, so the same colour ties an image to what the widget shows.

FORM: Badge Insert, position 1 on my grounded list, the pick card, seed:04bd1909b4cf7ba7.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
