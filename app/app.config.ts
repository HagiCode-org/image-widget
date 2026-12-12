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
  version: '0.0.1',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  // The package id and the store listing are undecided (see PRODUCT.md); this one is a working id.
  android: { package: 'org.hagicode.imagewidget' },
  plugins: [['react-native-android-widget', widgetConfig], 'expo-image-picker'],
});
