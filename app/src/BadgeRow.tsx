import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from './icons';
import { readDataUri, type StoredImage } from './store';
import { t } from './strings';
import { bandOf, type Theme } from './theme';

type Props = { theme: Theme; image: StoredImage; position: number; total: number; showing: boolean; onOpen: () => void };

/** One image in the set: thumbnail, a filled band label carrying the name, and a meta line. */
export function BadgeRow({ theme, image, position, total, showing, onOpen }: Props) {
  const band = bandOf(image.band);
  const uri = readDataUri(image.id);
  const kb = Math.max(1, Math.round((image.bytes * 3) / 4 / 1024));
  return (
    <Pressable
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${t.actionsFor(image.label)}. ${t.position(position + 1, total)}${showing ? `. ${t.showing}` : ''}`}
      android_ripple={{ color: theme.selected }}
      style={[styles.row, { backgroundColor: theme.surface, borderColor: showing ? theme.ink : theme.outline, borderWidth: showing ? 2 : 1 }]}
    >
      <View style={[styles.thumbBox, { backgroundColor: theme.frame }]}>
        {uri ? <Image source={{ uri }} style={styles.thumb} resizeMode="contain" /> : null}
      </View>
      <View style={styles.body}>
        <View style={[styles.label, { backgroundColor: band.color }]}>
          <Text style={[styles.labelText, { color: band.on }]} numberOfLines={1}>
            {image.label}
          </Text>
        </View>
        <Text style={[styles.meta, { color: theme.muted }]}>
          {position + 1}. {image.width}×{image.height} · {kb} KB
        </Text>
        {showing ? <Text style={[styles.showing, { color: theme.ink }]}>{t.showing}</Text> : null}
      </View>
      <View style={styles.more}>
        <Icon name="more" color={theme.muted} size={24} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 88, borderRadius: 12, flexDirection: 'row', alignItems: 'center', padding: 8, gap: 12 },
  thumbBox: { width: 72, height: 72, borderRadius: 8, overflow: 'hidden' },
  thumb: { width: '100%', height: '100%' },
  body: { flex: 1, gap: 4, alignItems: 'flex-start' },
  label: { maxWidth: '100%', minHeight: 28, borderRadius: 6, paddingHorizontal: 10, justifyContent: 'center' },
  labelText: { fontSize: 15, fontWeight: '700' },
  meta: { fontSize: 13 },
  showing: { fontSize: 13, fontWeight: '600' },
  more: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
