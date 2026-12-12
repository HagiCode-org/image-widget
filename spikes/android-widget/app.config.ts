import type { ConfigContext, ExpoConfig } from 'expo/config';
import type { WithAndroidWidgetsParams } from 'react-native-android-widget';

const widgetConfig: WithAndroidWidgetsParams = {
  widgets: [
    {
      name: 'QrWidget',
      label: 'QR Widget',
      description: 'Switch between QR codes',
      minWidth: '110dp',
      minHeight: '110dp',
      targetCellWidth: 2,
      targetCellHeight: 2,
      updatePeriodMillis: 0,
    },
  ],
};

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'QR Widget Spike (android-widget)',
  slug: 'qr-widget-spike-android-widget',
  version: '0.0.1',
  orientation: 'portrait',
  android: { package: 'org.hagicode.qrwidget.spike.androidwidget' },
  plugins: [['react-native-android-widget', widgetConfig]],
});
