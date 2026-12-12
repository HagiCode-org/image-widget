# Widget spikes

Three throwaway Expo (SDK 58) apps that answer one question: can an Expo app drive an Android home-screen widget that shows an image and switches to the next one on tap? QR codes were used as the test images because they are easy to verify by decoding; the widget itself does not depend on QR codes.

Both were built as release APKs (`expo prebuild --platform android`, then `./gradlew assembleRelease`, JDK 21) and checked on a real phone (Android 15, HyperOS). The QR codes were decoded from on-device screenshots with `jsQR`.

| | `expo-widgets/` | `android-widget/` |
| --- | --- | --- |
| Library | `expo-widgets` 58 + `@expo/ui` (Jetpack Compose subset) | `react-native-android-widget` 0.26 |
| QR source | PNG written to `widgetsDirectory` (hand-rolled encoder in `src/qr.ts`), shown with `Image` | SVG string from `uqr`, shown with `SvgWidget` |
| Switch on tap | `Button onClick` returns the new props; works with no app process running | `clickAction` on a `TextWidget`; a headless JS task keeps the index in a file and re-renders |
| Result on phone | All 3 codes shown and decoded, `<` `>` work, wraps around | All 3 codes shown and decoded, `<` `>` work, wraps around |
| Caveats | Widget code must be self-contained (no module-scope values, no hooks); the launcher listed the widget as 3x2 although `targetCellWidth`/`targetCellHeight` were 2 | `clickAction` on `SvgWidget` or on a container `FlexWidget` never fired (taps arrived as `WIDGET_RESIZED`); only leaf `TextWidget` clicks worked; needs `'use no memo'` |

Not covered yet: tablet, dark mode, widget resize, battery/ROM restrictions on refresh, WeChat codes imported from a screenshot.

Build one spike:

```bash
cd spikes/<name> && pnpm install
export JAVA_HOME=<jdk 21> ANDROID_HOME=$HOME/Android/Sdk
pnpm exec expo prebuild --platform android --clean
cd android && ./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
```

Open the app once (`expo-widgets` needs "Publish QR codes to widget" to write the images), then add the widget from the launcher's widget picker.

## `image-picker/`: pick several images from the photo library

Built on the `react-native-android-widget` spike, with QR codes removed. Status: checked on a real phone (Android 15, HyperOS), see Result below.

- `expo-image-picker` opens the system photo picker with multiple selection (up to 10, in tap order).
- `expo-image-manipulator` downscales each image to at most 640 px on its long side and saves a JPEG (quality 0.8) as base64.
- The base64 text goes to a file in the app's document folder (`image-widget-<id>.b64`), the list and the current index to `image-widget-state.json`. The headless widget task reads these files.
- `ImageWidget` accepts only `require()` ids, `http(s)` URLs and `data:image` URIs, never a `file://` URI, so the widget builds a `data:image/jpeg;base64,...` URI. The downscale keeps each one near 100 KB, well under the roughly 1 MB limit on a widget update.
- `<` and `>` `TextWidget`s switch images, as in the QR spike.

Result (4 generated JPEGs: 1600x1000, 1000x1800, 6000x4000, 1200x1200):

- The system photo picker returned all 4 in tap order; each was stored as a 31-36 KB JPEG with its long side at 640 px (the 6000x4000 one became 640x426).
- The widget showed each image with the right aspect ratio (landscape, portrait, square), the counter read `n / 4`, and `>` wrapped from 4/4 to 1/4. 8 of 8 `>` taps and 4 of 4 `<` taps worked after the widget had settled.
- The stored images and the index survived reinstalling the APK over the old one.
- `ImageWidget` needs `imageWidth` and `imageHeight` to match the stored image: a fixed 400x400 squeezed landscape images into a square.
- The first 3 taps right after adding the widget to the home screen arrived as `WIDGET_RESIZED` with no click action, and the 4th worked. The same thing happened again while the launcher's resize handles were still showing: taps in that edit mode only resize. After leaving edit mode (Home key) every tap was a `WIDGET_CLICK`.
- Not covered: tablet, the 10-image limit, HEIC and PNG sources, process death while the app is closed for days, timed auto-rotation.

### Resizable widget

The widget declares `resizeMode: 'horizontal|vertical'` with `minWidth` and `minHeight` of 70 dp (it was fixed at 2x2 with `resizeMode="none"` before). The launcher reports the new size in `widgetInfo.width` and `widgetInfo.height` (dp) on `WIDGET_RESIZED`, and `src/ImageWidget.tsx` picks a layout from it:

| Layout | When | What it looks like |
| --- | --- | --- |
| wide | width >= 1.6 x height | `<` and `>` left and right of the image, the image gets the full height, no counter |
| tall or square | otherwise | image on top, `<  n / total  >` row below |
| tiny | shorter side < 110 dp | same, with smaller arrows (20 instead of 26) and no counter |

Checked on the phone with "Adjust size" (long press the widget) at 194x133 dp, 194x59 dp, 120x280 dp and 148x66 dp. Images kept their aspect ratio in all of them, and after the resize `<` and `>` kept working (6 of 6 taps). `MAX_SIDE` went from 640 to 960 px because a larger widget would show the smaller image blurry; the stored size per image stays below about 100 KB.

Limits seen: this launcher (HyperOS) would not make the widget narrower than 2 columns (about 120 dp) and could not grow it over home-screen icons. Not checked: a larger grid (4x4 or more), other launchers, and the tiny layout at a real 1x1.
