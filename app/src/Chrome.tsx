import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from './icons';
import { t } from './strings';
import type { Theme } from './theme';

export const NAV_HEIGHT = 80;

export function TopBar({ theme, title, subtitle, topInset }: { theme: Theme; title: string; subtitle: string; topInset: number }) {
  return (
    <View style={[styles.top, { paddingTop: topInset + 8, backgroundColor: theme.bg }]}>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.ink }]}>
        {title}
      </Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>
    </View>
  );
}

export function NavBar({ theme, bottomInset, onScan }: { theme: Theme; bottomInset: number; onScan: () => void }) {
  return (
    <View style={[styles.nav, { height: NAV_HEIGHT + bottomInset, paddingBottom: bottomInset, backgroundColor: theme.surface, borderTopColor: theme.outline }]}>
      <View style={styles.dest} accessible accessibilityRole="tab" accessibilityState={{ selected: true }} accessibilityLabel={t.navSet}>
        <View style={[styles.indicator, { backgroundColor: theme.selected }]}>
          <Icon name="images" color={theme.ink} />
        </View>
        <Text style={[styles.navText, { color: theme.ink, fontWeight: '700' }]}>{t.navSet}</Text>
      </View>
      <Pressable
        style={[styles.dest, { opacity: 0.5 }]}
        onPress={onScan}
        accessibilityRole="tab"
        accessibilityState={{ selected: false, disabled: true }}
        accessibilityLabel={`${t.navScan}, ${t.scanSoon}`}
      >
        <View style={styles.indicator}>
          <Icon name="scan" color={theme.muted} />
        </View>
        <Text style={[styles.navText, { color: theme.muted }]}>{t.navScan}</Text>
      </Pressable>
    </View>
  );
}

type FabProps = { theme: Theme; label: string; disabled: boolean; busy: boolean; bottom: number; onPress: () => void };

export function Fab({ theme, label, disabled, busy, bottom, onPress }: FabProps) {
  const color = disabled ? theme.muted : theme.onPrimary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || busy}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || busy, busy }}
      android_ripple={{ color: 'rgba(255,255,255,0.24)', borderless: false }}
      style={[styles.fab, { bottom, backgroundColor: disabled ? theme.selected : theme.primary }]}
    >
      {busy ? <ActivityIndicator color={color} /> : <Icon name="plus" color={color} />}
      <Text style={[styles.fabText, { color }]}>{label}</Text>
    </Pressable>
  );
}

export function Snackbar({ theme, message, action, onAction, bottom }: { theme: Theme; message: string; action?: string; onAction?: () => void; bottom: number }) {
  return (
    <View style={[styles.snack, { bottom, backgroundColor: theme.dark ? '#e6e3da' : '#2b2c33' }]} accessibilityLiveRegion="polite">
      <Text style={[styles.snackText, { color: theme.dark ? '#14151a' : '#f1efe8' }]}>{message}</Text>
      {action ? (
        <Pressable onPress={onAction} accessibilityRole="button" style={styles.snackAction}>
          <Text style={[styles.snackActionText, { color: theme.dark ? '#0b3d91' : '#ffcf33' }]}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  top: { paddingHorizontal: 16, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { fontSize: 14, marginTop: 2 },
  nav: { flexDirection: 'row', borderTopWidth: 1, paddingTop: 12 },
  dest: { flex: 1, alignItems: 'center', gap: 4, minHeight: 48 },
  indicator: { width: 64, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 12 },
  fab: { position: 'absolute', right: 16, minHeight: 56, borderRadius: 16, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12, elevation: 3 },
  fabText: { fontSize: 15, fontWeight: '600' },
  snack: { position: 'absolute', left: 16, right: 16, minHeight: 48, borderRadius: 4, paddingLeft: 16, flexDirection: 'row', alignItems: 'center', elevation: 6 },
  snackText: { flex: 1, fontSize: 14, paddingVertical: 12 },
  snackAction: { minWidth: 48, minHeight: 48, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  snackActionText: { fontSize: 14, fontWeight: '700' },
});
