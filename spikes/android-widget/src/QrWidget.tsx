'use no memo';
import React from 'react';
import { FlexWidget, SvgWidget, TextWidget } from 'react-native-android-widget';

import { ENTRIES, qrSvg } from './entries';

// Only the < and > TextWidgets carry a clickAction. A clickAction on the SvgWidget or on a
// container FlexWidget made every tap arrive as a no-action event on the test phone.
export function QrWidget({ index }: { index: number }) {
  const entry = ENTRIES[index % ENTRIES.length];
  return (
    <FlexWidget
      style={{ height: 'match_parent', width: 'match_parent', backgroundColor: '#ffffff', borderRadius: 16, padding: 6 }}
    >
      <FlexWidget style={{ flex: 1, width: 'match_parent' }}>
        <SvgWidget
          svg={qrSvg(entry.text)}
          style={{ height: 'match_parent', width: 'match_parent' }}
        />
      </FlexWidget>
      <FlexWidget style={{ flexDirection: 'row', width: 'match_parent', alignItems: 'center', justifyContent: 'space-between' }}>
        <TextWidget text="<" clickAction="PREV" style={{ fontSize: 26, color: '#111111', padding: 8 }} />
        <TextWidget text={entry.label} style={{ fontSize: 14, color: '#111111' }} />
        <TextWidget text=">" clickAction="NEXT" style={{ fontSize: 26, color: '#111111', padding: 8 }} />
      </FlexWidget>
    </FlexWidget>
  );
}
