import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { requestWidgetUpdate } from 'react-native-android-widget';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionsSheet } from './src/ActionsSheet';
import { BadgeRow } from './src/BadgeRow';
import { Fab, NAV_HEIGHT, NavBar, Snackbar, TopBar, type Tab } from './src/Chrome';
import { PhotoWidget } from './src/ImageWidget';
import { Preview } from './src/Preview';
import { ScanScreen } from './src/ScanScreen';
import {
  MAX_IMAGES,
  addImages,
  moveImage,
  purgeImage,
  readState,
  removeImage,
  replaceImage,
  restoreImage,
  stepIndex,
  updateImage,
  type BandId,
  type Removed,
  type State,
} from './src/store';
import { t } from './src/strings';
import { useTheme } from './src/theme';

async function refreshWidget(state: State): Promise<void> {
  try {
    await requestWidgetUpdate({
      widgetName: 'ImageWidget',
      renderWidget: (info) => <PhotoWidget index={state.index} images={state.images} width={info.width} height={info.height} />,
      widgetNotFound: () => {},
    });
  } catch (error) {
    console.log('[img] widget refresh failed', String(error));
  }
}

type Snack = { message: string; action?: string; onAction?: () => void };

function Screen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<State>(() => readState());
  const [sheetId, setSheetId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('set');
  const [busy, setBusy] = useState(false);
  const [snack, setSnack] = useState<Snack | null>(null);
  const snackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snackHasUndo = useRef(false);
  const pending = useRef<Removed | null>(null);

  const count = state.images.length;
  const full = count >= MAX_IMAGES;
  const showingId = count ? state.images[state.index % count]?.id : undefined;
  const sheetImage = state.images.find((image) => image.id === sheetId);
  const sheetPosition = sheetImage ? state.images.indexOf(sheetImage) : -1;

  const apply = useCallback((next: State) => {
    setState(next);
    void refreshWidget(next);
  }, []);

  const flush = useCallback(() => {
    if (pending.current) purgeImage(pending.current.image.id);
    pending.current = null;
  }, []);

  const show = useCallback((next: Snack | null, ms = 4000) => {
    if (snackTimer.current) clearTimeout(snackTimer.current);
    // A snackbar that replaces the undo one ends the undo window: the removal becomes final.
    if (snackHasUndo.current && next?.action !== t.undo) flush();
    snackHasUndo.current = next?.action === t.undo;
    setSnack(next);
    if (next) {
      snackTimer.current = setTimeout(() => {
        setSnack(null);
        if (next.action) flush();
        snackHasUndo.current = false;
      }, ms);
    }
  }, [flush]);

  useEffect(() => () => {
    if (snackTimer.current) clearTimeout(snackTimer.current);
  }, []);

  const onAdd = async () => {
    setBusy(true);
    try {
      const { state: next, added, skipped } = await addImages();
      if (added || skipped) apply(next);
      if (skipped) show({ message: t.failed(skipped) });
      else if (added) show({ message: t.added(added) });
    } catch (error) {
      console.log('[img] add failed', String(error));
      show({ message: t.failed(1) });
    } finally {
      setBusy(false);
    }
  };

  const onReplace = async () => {
    if (!sheetId) return;
    const id = sheetId;
    setSheetId(null);
    setBusy(true);
    try {
      const { state: next, ok, cancelled } = await replaceImage(id);
      if (ok) {
        apply(next);
        show({ message: t.replaced });
      } else if (!cancelled) {
        show({ message: t.replaceFailed });
      }
    } finally {
      setBusy(false);
    }
  };

  const onRemove = () => {
    if (!sheetId) return;
    flush();
    const { state: next, removed } = removeImage(sheetId);
    setSheetId(null);
    if (!removed) return;
    pending.current = removed;
    apply(next);
    show(
      {
        message: t.removed,
        action: t.undo,
        onAction: () => {
          if (!pending.current) return;
          apply(restoreImage(pending.current));
          pending.current = null;
          show(null);
        },
      },
      5000,
    );
  };

  // System Back leaves Scan for the set; on the set it keeps its normal behaviour (leave the app).
  useEffect(() => {
    if (tab !== 'scan') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setTab('set');
      return true;
    });
    return () => subscription.remove();
  }, [tab]);

  const notify = useCallback((message: string) => show({ message }, 3000), [show]);
  const fabBottom = NAV_HEIGHT + insets.bottom + 16;

  return (
    <View style={[styles.root, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.dark ? 'light-content' : 'dark-content'} />
      {tab === 'scan' ? (
        <ScanScreen theme={theme} topInset={insets.top} bottomInset={insets.bottom} notify={notify} />
      ) : (
        <>
          <TopBar theme={theme} title={t.title} subtitle={t.count(count, MAX_IMAGES)} topInset={insets.top} />
          <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 56 + 32 + 16 }]} keyboardShouldPersistTaps="handled">
            {count === 0 ? (
              <View style={styles.empty}>
                <Text accessibilityRole="header" style={[styles.emptyTitle, { color: theme.ink }]}>
                  {t.emptyTitle}
                </Text>
                <Text style={[styles.step, { color: theme.ink }]}>1. {t.step1}</Text>
                <Text style={[styles.step, { color: theme.ink }]}>2. {t.step2}</Text>
              </View>
            ) : (
              <>
                <Preview theme={theme} state={state} onStep={(delta) => apply(stepIndex(delta))} />
                <View style={styles.list}>
                  {state.images.map((image, i) => (
                    <BadgeRow
                      key={image.id}
                      theme={theme}
                      image={image}
                      position={i}
                      total={count}
                      showing={image.id === showingId}
                      onOpen={() => setSheetId(image.id)}
                    />
                  ))}
                </View>
                {full ? <Text style={[styles.note, { color: theme.muted }]}>{t.full(MAX_IMAGES)}</Text> : null}
              </>
            )}
            <Text style={[styles.powered, { color: theme.muted }]}>{t.powered}</Text>
          </ScrollView>
          <Fab theme={theme} label={count ? t.add : t.choose} disabled={full} busy={busy} bottom={fabBottom} onPress={onAdd} />
        </>
      )}
      <NavBar theme={theme} bottomInset={insets.bottom} tab={tab} onSelect={setTab} />
      {snack ? <Snackbar theme={theme} message={snack.message} action={snack.action} onAction={snack.onAction} bottom={tab === 'scan' ? fabBottom : fabBottom + 56 + 8} /> : null}
      <ActionsSheet
        theme={theme}
        image={sheetImage}
        position={sheetPosition}
        total={count}
        first={sheetPosition <= 0}
        last={sheetPosition === count - 1}
        bottomInset={insets.bottom}
        onClose={() => setSheetId(null)}
        onRename={(label) => sheetId && apply(updateImage(sheetId, { label }))}
        onBand={(band: BandId) => sheetId && apply(updateImage(sheetId, { band }))}
        onMove={(delta) => sheetId && apply(moveImage(sheetId, delta))}
        onReplace={onReplace}
        onRemove={onRemove}
      />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Screen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 16, gap: 16 },
  list: { gap: 8 },
  note: { fontSize: 14, lineHeight: 20 },
  empty: { gap: 12, paddingTop: 24 },
  emptyTitle: { fontSize: 24, fontWeight: '700', lineHeight: 30 },
  step: { fontSize: 16, lineHeight: 24 },
  powered: { fontSize: 12, textAlign: 'center', paddingTop: 8 },
});
