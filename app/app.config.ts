import type { ConfigContext, ExpoConfig } from 'expo/config';
import type { WithAndroidWidgetsParams } from 'react-native-android-widget';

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
  slug: 'image-widget',
  // Brand icon: a stack of picture cards with the HagiCode cat mark (see assets/icon/).
  icon: './assets/icon/icon-master-v3-hagicode-1024.png',
  version: '0.0.1',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  // The package id and the store listing are undecided (see PRODUCT.md); this one is a working id.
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
