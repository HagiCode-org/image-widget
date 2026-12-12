# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Users

Primary user: a person who has to show a specific image to someone else, quickly and in person (for example a LinkedIn or WeChat QR code, a card, a ticket, a poster or a note), straight from the Android home screen, without opening a gallery or an app first. (Confirmed by the owner.)

Second job, confirmed as wanted: quickly scanning other people's codes. It is built as the app's Scan tab (live camera, QR codes only, last 10 reads kept on the phone); see Capabilities and Constraints.

Other audiences (people who only want photos or posters to look at on the home screen) are not a confirmed target. Do not design for them first.

## Product Purpose

Image Widget is an Android home-screen widget with a companion app. The user picks a small set of images; the widget shows them and switches between them with one tap. The images can be anything. QR codes are one common image source, not a core concept of the widget.

Success: the right image is on screen in one glance and at most a few taps from the home screen.

## Positioning

A curated small set with one-tap switching. The user hand-picks a few images (the spike limit is 10) and the widget shows exactly those. It is not a gallery, not a library browser and not a slideshow of the whole photo library. (Confirmed by the owner.)

## Operating Context

- The widget lives on the Android launcher; the companion app is where images are picked and managed.
- Images come from the system photo picker, in tap order. They are downscaled on the device and stored in the app's own storage, so the widget can show them with no app process running.
- Tapping `<` and `>` in the widget switches images; the index wraps around. Timed rotation is not built.
- The widget is resizable. The spikes showed three layouts (wide, tall or square, tiny) chosen from the size the launcher reports.
- Launcher behavior varies. On the one tested device (Android 15, HyperOS), taps right after adding or while resizing arrive as resize events, and the launcher would not shrink the widget below about 2 columns. Other launchers, tablets and larger grids are untested.

## Capabilities and Constraints

Built in the companion app (`app/`): pick up to 10 images from the photo library; store them locally; name each image and give it a colour band; reorder, replace and remove images; show the current one in a resizable home-screen widget with `<` and `>`; preview the widget's wide, tall and tiny layouts in the app; scan QR codes with the camera (a web link opens after a short visible hold with Cancel, anything else is shown with Copy; the last 10 reads are kept on the phone); English and Chinese by device language; light and dark themes. Stack found in the repo: Expo SDK 58, React Native 0.88, `react-native-android-widget`, `expo-camera`. The throwaway spikes in `spikes/` (which also tested the `expo-widgets` route) came first and measured the widget approach on a real phone.

Builds: CI builds Android APKs on EAS (`.github/workflows/`), a rolling `dev` pre-release from `main` and stable releases when a release is published. Distribution is by sideloaded APK.

Planned, not built: timed rotation. Unresolved for scanning: saving a scanned code into the image set, barcodes other than QR, scanning from a photo, and whether scan history may ever sync (see `.impeccable/surfaces/app-src-scanscreen-tsx.md`).

Constraints confirmed by the owner:

- Open source, Apache-2.0 (`LICENSE`, `NOTICE`), published under HagiCode-org.
- The app must display "Powered by HagiCode" attribution information. Where and how it appears is undecided.
- Store listing is a future consideration. The target store is Google Play. The final product name is undecided.
- The Android package id is decided: `org.hagicode.imagewidget`. It is permanent once uploaded to Google Play; do not change it. The EAS keystore is bound to it.

Not confirmed, so not a constraint: Android as the only platform forever, offline-only or no-network behavior, and privacy or analytics policy. Future work must ask before assuming them.

## Brand Commitments

The product carries HagiCode's "Powered by" attribution. No logo, voice or identity beyond that has been confirmed. `image-widget` is the repository name and "Image Widget" is its display name in `.hagicode/monospecs.yaml`; neither is confirmed as the shipping product name.

## Evidence on Hand

- Spike apps and their measured results on a real phone: `spikes/README.md`, `spikes/android-widget/`, `spikes/expo-widgets/`, `spikes/image-picker/`.
- Repository icon: `.hagicode/icons/image-widget.avif` in the monorepo root.
- On-device screenshots (Android 15, HyperOS, test images) used by the README: `docs/screenshots/`. There is no on-device capture yet of the Scan tab or of the widget on the home screen.
- Absent: users, testimonials, benchmarks, store listing copy, pricing and any stable production release. Do not invent them.

## Product Principles

- The right image first: the widget exists to put one chosen image in front of someone fast; every addition is judged by whether it shortens that path.
- Small, hand-picked sets over libraries: the user curates a few images; do not turn the product into a gallery.
- Images are the user's content: keep them faithful (correct aspect ratio, legible for scanning) and never alter or explain them.
- Work where the launcher is unreliable: taps, resizing and refresh behave differently across launchers, so the widget must stay correct and recoverable on devices that were not tested.
- Open and attributed: Apache-2.0 and the HagiCode attribution are part of the product, not an afterthought.

## Accessibility & Inclusion

No product-specific standard has been established. Widget touch targets and content descriptions for images are still to be decided.
