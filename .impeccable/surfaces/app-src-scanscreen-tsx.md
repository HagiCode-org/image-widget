---
version: 1
slug: "app-src-scanscreen-tsx"
primary_target: "app/src/ScanScreen.tsx"
related_targets: []
---

# Scan screen (companion app, second destination)

Scope: the "Scan" destination of `app/`, built as `app/src/ScanScreen.tsx`. Visitor mode: Operate. Platform: android (Material 3 structure and controls). Inherits the world in DESIGN.md; nothing there is replaced.

Audience and task: a person in front of someone who holds up a QR code (a WeChat or LinkedIn card, a link). They lift the phone, the camera is already looking, the code is read, the result is in front of them. Success: no tap needed to start; a result within a second or two of framing.

Confirmed by the owner: a scanned link is opened directly; QR codes only, live camera; request the camera permission; keep the last 10 scans as history.
Shape decisions to hold: only http(s) links open, anything else is shown with Copy; a link opens after a short visible hold with Cancel (about 1.5 s), so nothing opens unseen; history stays on the phone, has Clear and per-row delete; a scan never touches the image set or the widget.

Constraints: Material 3 structure, system Back returns to Set; 48 dp targets; edge-to-edge insets; dark scheme first-class; font scale 1.3 must not clip; no fab, no network from the app itself; "Powered by HagiCode" stays on the Set screen only.

Unresolved: saving a scanned code into the image set; barcodes; scanning from a photo; whether history may ever sync.

## Direction contract

THESIS: Scanning is the badge reader at the door: a dark window with four corner marks, and what it reads becomes a plain ink-labelled badge in a short list. It refuses the full-screen camera with a floating pill of controls.

OWN-WORLD: same card stock, ink and Launcher Black as the Set screen. The camera window is a 12 dp card on Launcher Black with a 1 dp edge, never a shadow. Band colours belong to my images only, so scanned items carry an Ink label (ink fill, ground-colour text), never a band. The four corner marks are the scan icon's own geometry at window size, Badge Yellow, 3 dp round strokes. Roboto in the same sharp steps.

STORY: The screen opens already looking. A code enters the window, the window freezes on the read, a result badge shows what was read, and for a link the badge counts a short hold with Cancel before the system opens it. Scan again returns to looking. Below, the last ten reads in order, newest first. Without permission the window is replaced by one sentence of why, and the one action that fixes it.

FIRST VIEWPORT: top bar "Scan" with the count of kept reads. The camera window right under it, torch toggle in its lower corner, a one-line hint below. Then the result badge or, when there is none, "Recent scans" with Clear. History rows: Ink label with the host or kind, content line, relative time, delete button. Nav bar with Scan selected.

FORM: Badge Insert, kept from the Set screen; the pick-card concept applies unchanged (a committed world is preserved, not re-rolled).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md updated, and no shipping raster without provenance.
