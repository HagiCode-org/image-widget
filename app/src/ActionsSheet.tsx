import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Icon, type IconName } from './icons';
import { BAND_IDS, type BandId, type StoredImage } from './store';
import { t } from './strings';
import { BANDS, type Theme } from './theme';

type Props = {
  theme: Theme;
  image: StoredImage | undefined;
  position: number;
  total: number;
  first: boolean;
  last: boolean;
  bottomInset: number;
  onClose: () => void;
  onRename: (label: string) => void;
  onBand: (band: BandId) => void;
  onMove: (delta: -1 | 1) => void;
  onReplace: () => void;
  onRemove: () => void;
};

/** Standard Material modal bottom sheet with the actions of one image. */
export function ActionsSheet({ theme, image, position, total, first, last, bottomInset, onClose, onRename, onBand, onMove, onReplace, onRemove }: Props) {
  const [label, setLabel] = useState('');
  useEffect(() => setLabel(image?.label ?? ''), [image?.id, image?.label]);

  const close = () => {
    const next = label.trim();
    if (image && next && next !== image.label) onRename(next.slice(0, 40));
    onClose();
  };

  const action = (icon: IconName, text: string, onPress: () => void, options: { disabled?: boolean; danger?: boolean } = {}) => {
    const color = options.danger ? theme.danger : theme.ink;
    return (
      <Pressable
        onPress={onPress}
        disabled={options.disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: !!options.disabled }}
        android_ripple={{ color: theme.selected }}
        style={[styles.action, options.disabled && { opacity: 0.38 }]}
      >
        <Icon name={icon} color={color} size={24} />
        <Text style={[styles.actionText, { color }]}>{text}</Text>
      </Pressable>
    );
  };

  return (
    <Modal visible={!!image} transparent animationType="slide" onRequestClose={close} statusBarTranslucent navigationBarTranslucent>
      <Pressable style={[styles.scrim, { backgroundColor: theme.scrim }]} onPress={close} accessibilityLabel={t.done} />
      <KeyboardAvoidingView behavior="padding" pointerEvents="box-none" style={styles.dock}>
        <View style={[styles.sheet, { backgroundColor: theme.surface, paddingBottom: 16 + bottomInset }]}>
          <View style={[styles.handle, { backgroundColor: theme.outline }]} />
          <Text style={[styles.where, { color: theme.ink }]}>{position >= 0 ? t.position(position + 1, total) : ''}</Text>
          <Text style={[styles.fieldLabel, { color: theme.muted }]}>{t.name}</Text>
          <TextInput
            value={label}
            onChangeText={setLabel}
            maxLength={40}
            returnKeyType="done"
            onSubmitEditing={close}
            selectionColor={theme.primary}
            style={[styles.input, { color: theme.ink, borderColor: theme.outline }]}
          />
          <Text style={[styles.fieldLabel, { color: theme.muted }]}>{t.band}</Text>
          <View style={styles.swatches} accessibilityRole="radiogroup">
            {BAND_IDS.map((id) => {
              const selected = image?.band === id;
              return (
                <Pressable
                  key={id}
                  onPress={() => onBand(id)}
                  accessibilityRole="radio"
                  accessibilityLabel={t.bands[id]}
                  accessibilityState={{ selected }}
                  style={styles.swatchTouch}
                >
                  <View style={[styles.swatch, { backgroundColor: BANDS[id].color, borderColor: selected ? theme.ink : 'transparent' }]}>
                    {selected ? <Icon name="check" color={BANDS[id].on} size={20} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
          {action('up', t.moveUp, () => onMove(-1), { disabled: first })}
          {action('down', t.moveDown, () => onMove(1), { disabled: last })}
          {action('replace', t.replace, onReplace)}
          {action('trash', t.remove, onRemove, { danger: true })}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill },
  dock: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 16, paddingTop: 12 },
  handle: { alignSelf: 'center', width: 32, height: 4, borderRadius: 2, marginBottom: 12 },
  where: { fontSize: 16, fontWeight: '700' },
  fieldLabel: { fontSize: 13, fontWeight: '500', marginTop: 8, marginBottom: 4 },
  input: { minHeight: 52, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, fontSize: 16 },
  swatches: { flexDirection: 'row', marginBottom: 8 },
  swatchTouch: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  swatch: { width: 40, height: 40, borderRadius: 20, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  action: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 16 },
  actionText: { fontSize: 16, fontWeight: '500' },
});
