# Widget spikes

Two throwaway Expo (SDK 58) apps that answer one question: can an Expo app drive an Android home-screen widget that shows an image and switches to the next one on tap? QR codes were used as the test images because they are easy to verify by decoding; the widget itself does not depend on QR codes.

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
