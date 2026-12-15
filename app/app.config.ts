import type { ConfigContext, ExpoConfig } from 'expo/config';
import type { WithAndroidWidgetsParams } from 'react-native-android-widget';
// Stamped by scripts/set-app-version.mjs in CI; the committed value is the local default.
import release from './release.json';

const widgetConfig: WithAndroidWidgetsParams = {
  widgets: [
    {
      name: 'ImageWidget',
      label: 'Image Widget',
      description: 'Switch between the images you picked',
      minWidth: '70dp',
      minHeight: '70dp',
      targetCellWidth: 2,
      targetCellHeight: 2,
      // resizable both ways; the layout adapts to the size, see src/ImageWidget.tsx
      resizeMode: 'horizontal|vertical',
      updatePeriodMillis: 0,
    },
  ],
};

// Android versionCode from the version: X.Y.Z -> XXYYZZ9999, X.Y.Z-dev.N -> XXYYZZNNNN (N <= 9998).
// Stable builds always outrank the dev builds of the same version, and both stay above the
// last EAS-issued versionCode (4) and above every code of the earlier XXYYZZNN scheme (the same
// X.Y.Z gives a larger number now). Expects X <= 20 and Y and Z each below 100, which keeps the
// code under Android's limit of 2147483647.
function versionCodeFor(version: string): number {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-dev\.(\d+))?$/.exec(version);
  if (!match) throw new Error(`Unsupported version for versionCode: ${version}`);
  const [major, minor, patch] = match.slice(1, 4).map(Number);
  const isDev = match[4] !== undefined;
  const build = isDev ? Number(match[4]) : 9999;
  if (major > 20 || minor > 99 || patch > 99 || (isDev && build > 9998)) throw new Error(`versionCode range exceeded for version: ${version}`);
  return major * 100_000_000 + minor * 1_000_000 + patch * 10_000 + build;
}

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Image Widget',
  // Must equal the slug of the EAS project that extra.eas.projectId points to.
  slug: 'imagewidget',
  // Brand icon: a stack of picture cards with the HagiCode cat mark (see assets/icon/).
  icon: './assets/icon/icon-master-v3-hagicode-1024.png',
  version: release.version,
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  // Linked to the EAS project (eas init --id); eas-cli cannot write this into a dynamic config.
  extra: { eas: { projectId: 'a8379b3e-b6b9-436f-9cfa-8fdd417ef5f8' } },
  // The package id is decided and permanent once uploaded to Google Play (see PRODUCT.md); the EAS keystore is bound to it.
  // The foreground is the full-bleed icon itself (opaque), so no launcher mask crops the cards.
  android: {
    package: 'org.hagicode.imagewidget',
    versionCode: versionCodeFor(release.version),
    adaptiveIcon: { foregroundImage: './assets/icon/icon-master-v3-hagicode-1024.png', backgroundColor: '#0080FF' },
  },
  plugins: [
    ['react-native-android-widget', widgetConfig],
    'expo-image-picker',
    // Launch splash: the picture-card mark on the brand blue, replacing Expo's default grid image.
    // splash-icon.png is the icon's card stack on a transparent canvas (cut from the icon master).
    ['expo-splash-screen', { image: './assets/icon/splash-icon.png', imageWidth: 240, backgroundColor: '#0080FF', resizeMode: 'contain' }],
    // Signs release builds with the CI upload keystore; see plugins/with-release-signing.js.
    './plugins/with-release-signing',
    // The scanner needs the camera only; no microphone.
    ['expo-camera', { cameraPermission: 'Image Widget uses the camera to scan QR codes. Images are not saved or sent anywhere.', recordAudioAndroid: false }],
  ],
});
