'use no memo';
import React from 'react';
import { FlexWidget, ImageWidget, TextWidget } from 'react-native-android-widget';

import { readDataUri, type StoredImage } from './store';

type Props = {
  index: number;
  images: StoredImage[];
  /** Widget size in dp, from `widgetInfo`. The launcher reports a new size after a resize. */
  width: number;
  height: number;
};

// Only the < and > TextWidgets carry a clickAction: in the QR spikes a clickAction on the image or on a
// container FlexWidget never fired on the test phone.
//
// Three layouts, chosen from the size in dp:
// - wide  (width >= 1.6 x height): the arrows sit left and right of the image, the image gets the full height
// - tall / square: the arrows and the counter sit in a row under the image
// - tiny  (shorter side < 110): same as above with smaller arrows and no counter
export function PhotoWidget({ index, images, width, height }: Props) {
  const count = images.length;
  const position = count ? index % count : 0;
  const image = count ? images[position] : undefined;
  const uri = image ? readDataUri(image.id) : undefined;
  const tiny = Math.min(width, height) < 110;
  const wide = width >= height * 1.6;
  const arrow = tiny ? 20 : 26;
  const arrowPad = tiny ? 4 : 8;
  const counter = count ? `${position + 1} / ${count}` : '0 / 0';

  const picture = uri ? (
    <ImageWidget
      image={uri as `data:image${string}`}
      imageWidth={image!.width}
      imageHeight={image!.height}
      resizeMode="contain"
      style={{ height: 'match_parent', width: 'match_parent', borderRadius: 10 }}
    />
  ) : (
    <TextWidget text={tiny ? 'Pick images' : 'Open the app and pick images'} style={{ fontSize: tiny ? 11 : 14, color: '#ffffff' }} />
  );

  const prev = <TextWidget text="<" clickAction="PREV" style={{ fontSize: arrow, color: '#ffffff', padding: arrowPad }} />;
  const next = <TextWidget text=">" clickAction="NEXT" style={{ fontSize: arrow, color: '#ffffff', padding: arrowPad }} />;

  if (wide) {
    return (
      <FlexWidget
        style={{ height: 'match_parent', width: 'match_parent', backgroundColor: '#111111', borderRadius: 16, padding: 6, flexDirection: 'row', alignItems: 'center' }}
      >
        {prev}
        <FlexWidget style={{ flex: 1, height: 'match_parent', justifyContent: 'center', alignItems: 'center' }}>{picture}</FlexWidget>
        {next}
      </FlexWidget>
    );
  }

  return (
    <FlexWidget style={{ height: 'match_parent', width: 'match_parent', backgroundColor: '#111111', borderRadius: 16, padding: tiny ? 3 : 6 }}>
      <FlexWidget style={{ flex: 1, width: 'match_parent', justifyContent: 'center', alignItems: 'center' }}>{picture}</FlexWidget>
      <FlexWidget style={{ flexDirection: 'row', width: 'match_parent', alignItems: 'center', justifyContent: 'space-between' }}>
        {prev}
        {tiny ? null : <TextWidget text={counter} style={{ fontSize: 14, color: '#ffffff' }} />}
        {next}
      </FlexWidget>
    </FlexWidget>
  );
}
