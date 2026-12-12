import { registerRootComponent } from 'expo';
import { registerWidgetTaskHandler } from 'react-native-android-widget';

import App from './App';
import { widgetTaskHandler } from './src/widget-task-handler';

registerWidgetTaskHandler(widgetTaskHandler);
registerRootComponent(App);
