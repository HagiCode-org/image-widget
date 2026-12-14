# Image Widget

**Put the image you need to show on your Android home screen, and switch between a few of them with one tap.**

Image Widget is an Android home-screen widget with a small companion app. You hand-pick up to 10 images (a LinkedIn or WeChat QR code, a business card, a ticket, a poster, a note), and the widget shows them. Tap `<` or `>` on the widget to move to the previous or next image. No gallery, no app to open first.

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/screenshots/01-first-run.webp" alt="First run: choose up to 10 images, then add the widget" width="220"><br><sub>Start empty, choose your images</sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/02-my-set.webp" alt="My set: a widget preview above the list of chosen images" width="220"><br><sub>Your set, with a widget preview</sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/03-edit-image.webp" alt="Edit sheet: rename, pick a band colour, reorder, replace or remove" width="220"><br><sub>Name, colour, reorder, replace</sub></td>
    <td align="center" width="25%"><img src="docs/screenshots/04-dark-mode.webp" alt="The same screen in dark mode" width="220"><br><sub>Follows the system dark mode</sub></td>
  </tr>
</table>

<sub>Screenshots are from a real Android 15 phone with test images. The preview card in the app mimics the widget; it is not a home-screen capture.</sub>

## Who it is for

Anyone who has to show a specific image to another person, quickly and in person: a QR code to connect on LinkedIn or WeChat, a card, a ticket, a boarding pass. The right image should be on screen in one glance, and at most a few taps from the home screen.

## What it does

- **A small, hand-picked set.** Choose up to 10 images from the photo picker. The widget shows exactly those, not your whole library.
- **One-tap switching.** `<` and `>` move through the set and wrap around at the ends. Switching works without the app running.
- **Resizable widget.** The layout adapts to the size you give it (wide, tall or square, tiny), and images keep their aspect ratio so codes stay scannable.
- **Names and colour bands.** Give each image a name and a colour band so you can tell them apart at a glance; reorder, replace or remove images from the edit sheet.
- **Your images stay on your phone.** Images are downscaled on the device and stored in the app's own storage.
- **QR scanner.** A second tab opens the camera to read someone else's QR code, with a list of your last 10 scans. A scanned web link shows its host and opens after a short hold, with a Cancel button; anything else is shown as text and never opened. You can also pick a picture of a QR code from your photo library. Pictures from the camera or the library are only decoded, never saved or sent anywhere.
- **English and Chinese**, following the device language, plus light and dark themes.

## Get it

Android APKs are built by CI and attached to [GitHub Releases](https://github.com/HagiCode-org/image-widget/releases): stable versions when a release is published, and a rolling `dev` pre-release for every change under `app/` on `main`. These are sideloaded APKs. There is no store listing yet, and the final product name is not decided.

After installing, open the app and choose your images. Then long-press the home screen, open **Widgets**, and pick **Image Widget**.

## Status

Early. The widget approach was validated on a real phone (Android 15, HyperOS) with throwaway spikes, then the app was built on top of it. Known limits:

- Launchers differ. On the one tested launcher, taps right after adding the widget, or while its resize handles are showing, count as resizes. Leave edit mode and taps work. Other launchers and tablets are untested.
- Timed rotation is not built yet; images switch on tap only.
- Android only for now.

Spike results and measurements are in [`spikes/README.md`](spikes/README.md). Product intent is in [`PRODUCT.md`](PRODUCT.md) and the visual design in [`DESIGN.md`](DESIGN.md).

## Build it yourself

The app lives in `app/` (Expo SDK 58, React Native 0.88, [`react-native-android-widget`](https://github.com/sAleksovski/react-native-android-widget)).

```bash
cd app
pnpm install
pnpm run typecheck
pnpm run android      # builds and runs on a connected device or emulator
```

The widget needs a native build, so Expo Go cannot run it. `pnpm run prebuild` regenerates the `android/` project.

## License

Apache-2.0, see `LICENSE` and `NOTICE`. Powered by HagiCode.
