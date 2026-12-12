import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from './icons';
import { readDataUri, type State } from './store';
import { t } from './strings';
import { bandOf, type Theme } from './theme';

type Layout = 'wide' | 'tall' | 'tiny';

type Props = { theme: Theme; state: State; onStep: (delta: -1 | 1) => void };

/** The widget as the launcher shows it: a badge whose band header names the image the widget shows now. */
export function Preview({ theme, state, onStep }: Props) {
  const [layout, setLayout] = useState<Layout>('wide');
  const count = state.images.length;
  const position = count ? state.index % count : 0;
  const image = state.images[position];
  const band = bandOf(image?.band);
  const uri = image ? readDataUri(image.id) : undefined;
  const tiny = layout === 'tiny';
  const frameHeight = layout === 'wide' ? 148 : layout === 'tall' ? 232 : 112;

  const arrow = (delta: -1 | 1) => (
    <Pressable
      onPress={() => onStep(delta)}
      accessibilityRole="button"
      accessibilityLabel={delta < 0 ? t.previous : t.next}
      style={({ pressed }) => [styles.arrow, pressed && { backgroundColor: 'rgba(255,255,255,0.16)' }]}
    >
      <Icon name={delta < 0 ? 'left' : 'right'} color="#ffffff" size={tiny ? 20 : 26} />
    </Pressable>
  );

  const picture = uri ? (
    <Image source={{ uri }} style={styles.picture} resizeMode="contain" accessibilityLabel={image?.label} />
  ) : null;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.outline }]}>
      <View style={[styles.header, { backgroundColor: band.color }]}>
        <Text style={[styles.headerName, { color: band.on }]} numberOfLines={1}>
          {image?.label ?? t.previewTitle}
        </Text>
        <Text style={[styles.headerPos, { color: band.on }]}>{count ? t.position(position + 1, count) : ''}</Text>
      </View>
      <View style={styles.stage}>
        <View
          style={[
            styles.frame,
            { backgroundColor: theme.frame, height: frameHeight, width: tiny ? 112 : '100%', flexDirection: layout === 'tall' ? 'column' : 'row' },
          ]}
        >
          {layout === 'tall' ? (
            <>
              <View style={styles.pictureBox}>{picture}</View>
              <View style={styles.arrowRow}>
                {arrow(-1)}
                {arrow(1)}
              </View>
            </>
          ) : (
            <>
              {arrow(-1)}
              <View style={styles.pictureBox}>{picture}</View>
              {arrow(1)}
            </>
          )}
        </View>
      </View>
      <View style={styles.switch} accessibilityRole="radiogroup">
        {(['wide', 'tall', 'tiny'] as const).map((id) => {
          const selected = layout === id;
          return (
            <Pressable
              key={id}
              onPress={() => setLayout(id)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              style={[styles.segment, { borderColor: theme.outline, backgroundColor: selected ? theme.selected : 'transparent' }]}
            >
              {selected ? <Icon name="check" color={theme.ink} size={18} /> : null}
              <Text style={[styles.segmentText, { color: theme.ink }]}>{t[id]}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
  header: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 8, gap: 12 },
  headerName: { flex: 1, fontSize: 18, fontWeight: '700' },
  headerPos: { fontSize: 14, fontWeight: '500' },
  stage: { padding: 12, alignItems: 'center' },
  frame: { borderRadius: 16, alignItems: 'center', justifyContent: 'center', padding: 6 },
  pictureBox: { flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
  picture: { width: '100%', height: '100%', borderRadius: 10 },
  arrow: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  arrowRow: { flexDirection: 'row', alignSelf: 'stretch', justifyContent: 'space-between' },
  switch: { flexDirection: 'row', gap: 8, paddingHorizontal: 12, paddingBottom: 12 },
  segment: { flex: 1, minHeight: 48, borderRadius: 24, borderWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  segmentText: { fontSize: 14, fontWeight: '500' },
});
