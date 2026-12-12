import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';

import { PhotoWidget } from './ImageWidget';
import { readState, writeState } from './store';

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  if (props.widgetInfo.widgetName !== 'ImageWidget') return;
  const state = readState();
  const count = state.images.length;
  let index = count ? state.index % count : 0;
  console.log('[img] action', props.widgetAction, props.clickAction, 'index', index, 'of', count, 'size', props.widgetInfo.width, 'x', props.widgetInfo.height);
  switch (props.widgetAction) {
    case 'WIDGET_CLICK':
      if (count && props.clickAction === 'NEXT') index = (index + 1) % count;
      if (count && props.clickAction === 'PREV') index = (index - 1 + count) % count;
      try {
        writeState({ ...state, index });
      } catch (error) {
        console.log('[img] writeState failed', String(error));
      }
    // fall through: re-render with the new index
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED':
      props.renderWidget(<PhotoWidget index={index} images={state.images} width={props.widgetInfo.width} height={props.widgetInfo.height} />);
      break;
    default:
      break;
  }
}
