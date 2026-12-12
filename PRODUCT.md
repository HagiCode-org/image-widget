# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Users

Primary user: a person who has to show a specific image to someone else, quickly and in person (for example a LinkedIn or WeChat QR code, a card, a ticket, a poster or a note), straight from the Android home screen, without opening a gallery or an app first. (Confirmed by the owner.)

Second job, confirmed as wanted: quickly scanning other people's codes. The owner described this as a capability to offer, and also as a future one; treat it as planned and not yet built.

Other audiences (people who only want photos or posters to look at on the home screen) are not a confirmed target. Do not design for them first.

## Product Purpose

Image Widget is an Android home-screen widget with a companion app. The user picks a small set of images; the widget shows them and switches between them with one tap. The images can be anything. QR codes are one common image source, not a core concept of the widget.

Success: the right image is on screen in one glance and at most a few taps from the home screen.

## Positioning

A curated small set with one-tap switching. The user hand-picks a few images (the spike limit is 10) and the widget shows exactly those. It is not a gallery, not a library browser and not a slideshow of the whole photo library. (Confirmed by the owner.)

## Operating Context

- The widget lives on the Android launcher; the companion app is where images are picked and managed.
- Images come from the system photo picker, in tap order. They are downscaled on the device and stored in the app's own storage, so the widget can show them with no app process running.
- Tapping `<` and `>` in the widget switches images; the index wraps around. Optional timed rotation is mentioned in the README and not yet built.
- The widget is resizable. The spikes showed three layouts (wide, tall or square, tiny) chosen from the size the launcher reports.
- Launcher behavior varies. On the one tested device (Android 15, HyperOS), taps right after adding or while resizing arrive as resize events, and the launcher would not shrink the widget below about 2 columns. Other launchers, tablets and larger grids are untested.

## Capabilities and Constraints

Built so far (spikes only, in `spikes/`): pick several images from the photo library; store them locally; show the current one in a home-screen widget; switch with `<` and `>`; resize the widget. Stack found in the repo: Expo SDK 58, React Native 0.88, `react-native-android-widget` (the `expo-widgets` route was also tested).

Planned, not built: scanning other people's codes from inside the app; timed rotation; a real app (the spikes are throwaway).

Constraints confirmed by the owner:

- Open source, Apache-2.0 (`LICENSE`, `NOTICE`), published under HagiCode-org.
- The app must display "Powered by HagiCode" attribution information. Where and how it appears is undecided.
- Store listing is a future consideration. The store, the final product name and the package id are undecided.

Not confirmed, so not a constraint: Android as the only platform forever, offline-only or no-network behavior, and privacy or analytics policy. Future work must ask before assuming them.

## Brand Commitments

The product carries HagiCode's "Powered by" attribution. No logo, voice or identity beyond that has been confirmed. `image-widget` is the repository name and "Image Widget" is its display name in `.hagicode/monospecs.yaml`; neither is confirmed as the shipping product name.

## Evidence on Hand

- Spike apps and their measured results on a real phone: `spikes/README.md`, `spikes/android-widget/`, `spikes/expo-widgets/`, `spikes/image-picker/`.
- Repository icon: `.hagicode/icons/image-widget.avif` in the monorepo root.
- Absent: users, testimonials, benchmarks, store listing copy, pricing and any production release. Do not invent them.

## Product Principles

- The right image first: the widget exists to put one chosen image in front of someone fast; every addition is judged by whether it shortens that path.
- Small, hand-picked sets over libraries: the user curates a few images; do not turn the product into a gallery.
- Images are the user's content: keep them faithful (correct aspect ratio, legible for scanning) and never alter or explain them.
- Work where the launcher is unreliable: taps, resizing and refresh behave differently across launchers, so the widget must stay correct and recoverable on devices that were not tested.
- Open and attributed: Apache-2.0 and the HagiCode attribution are part of the product, not an afterthought.

## Accessibility & Inclusion

No product-specific standard has been established. Widget touch targets and content descriptions for images are still to be decided.
