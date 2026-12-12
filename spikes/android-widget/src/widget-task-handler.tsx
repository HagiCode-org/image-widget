import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';

import { ENTRIES, readIndex, writeIndex } from './entries';
import { QrWidget } from './QrWidget';

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  if (props.widgetInfo.widgetName !== 'QrWidget') return;
  let index = readIndex();
  console.log('[qr] action', props.widgetAction, props.clickAction, 'index', index);
  switch (props.widgetAction) {
    case 'WIDGET_CLICK':
      if (props.clickAction === 'NEXT') index = (index + 1) % ENTRIES.length;
      if (props.clickAction === 'PREV') index = (index - 1 + ENTRIES.length) % ENTRIES.length;
      try {
        writeIndex(index);
        console.log('[qr] wrote', index);
      } catch (error) {
        console.log('[qr] writeIndex failed', String(error));
      }
    // fall through: re-render with the new index
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED':
      props.renderWidget(<QrWidget index={index} />);
      break;
    default:
      break;
  }
}
