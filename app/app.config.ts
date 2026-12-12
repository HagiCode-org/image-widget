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
    adaptiveIcon: { foregroundImage: './assets/icon/icon-master-v3-hagicode-1024.png', backgroundColor: '#0080FF' },
  },
  plugins: [
    ['react-native-android-widget', widgetConfig],
    'expo-image-picker',
    // The scanner needs the camera only; no microphone.
    ['expo-camera', { cameraPermission: 'Image Widget uses the camera to scan QR codes. Images are not saved or sent anywhere.', recordAudioAndroid: false }],
  ],
});
