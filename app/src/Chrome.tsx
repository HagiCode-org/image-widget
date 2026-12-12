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

export type Tab = 'set' | 'scan';

function NavItem({ theme, label, icon, selected, onPress }: { theme: Theme; label: string; icon: 'images' | 'scan'; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.dest, pressed && { opacity: 0.7 }]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
    >
      <View key={selected ? 'on' : 'off'} style={[styles.indicator, { backgroundColor: selected ? theme.selected : 'transparent' }]}>
        <Icon name={icon} color={selected ? theme.ink : theme.muted} />
      </View>
      <Text style={[styles.navText, { color: selected ? theme.ink : theme.muted, fontWeight: selected ? '700' : '400' }]}>{label}</Text>
    </Pressable>
  );
}

export function NavBar({ theme, bottomInset, tab, onSelect }: { theme: Theme; bottomInset: number; tab: Tab; onSelect: (tab: Tab) => void }) {
  return (
    <View style={[styles.nav, { height: NAV_HEIGHT + bottomInset, paddingBottom: bottomInset, backgroundColor: theme.surface, borderTopColor: theme.outline }]}>
      <NavItem theme={theme} label={t.navSet} icon="images" selected={tab === 'set'} onPress={() => onSelect('set')} />
      <NavItem theme={theme} label={t.navScan} icon="scan" selected={tab === 'scan'} onPress={() => onSelect('scan')} />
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
  indicator: { width: 64, height: 32, borderRadius: 16, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 12 },
  fab: { position: 'absolute', right: 16, minHeight: 56, borderRadius: 16, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 12, elevation: 3 },
  fabText: { fontSize: 15, fontWeight: '600' },
  snack: { position: 'absolute', left: 16, right: 16, minHeight: 48, borderRadius: 4, paddingLeft: 16, flexDirection: 'row', alignItems: 'center', elevation: 6 },
  snackText: { flex: 1, fontSize: 14, paddingVertical: 12 },
  snackAction: { minWidth: 48, minHeight: 48, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  snackActionText: { fontSize: 14, fontWeight: '700' },
});
