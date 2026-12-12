import { CameraView, scanFromURLAsync, useCameraPermissions } from 'expo-camera';
import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from 'expo-image-picker';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Icon, type IconName } from './icons';
import { NAV_HEIGHT, TopBar } from './Chrome';
import { ago, addScan, clearScans, hostOf, labelOf, linkOf, readScans, removeScan, type Scan } from './scanStore';
import { t } from './strings';
import type { Theme } from './theme';

const HOLD_MS = 1500;
const MARK = '#ffcf33';

type Result = { data: string; link: string | null; phase: 'holding' | 'done' };

type Props = { theme: Theme; topInset: number; bottomInset: number; notify: (message: string) => void };

/** The scan destination: a camera window, the result badge, and the last ten reads. */
export function ScanScreen({ theme, topInset, bottomInset, notify }: Props) {
  const { width, height } = useWindowDimensions();
  const [permission, requestPermission] = useCameraPermissions();
  const [scans, setScans] = useState<Scan[]>(() => readScans());
  const [result, setResult] = useState<Result | null>(null);
  const [torch, setTorch] = useState(false);
  const [cameraKey, setCameraKey] = useState(0);
  const [cameraFailed, setCameraFailed] = useState(false);
  const locked = useRef(false);
  const picking = useRef(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);

  const windowW = width - 32;
  const windowH = Math.min(windowW, Math.round(height * 0.34));

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (holdTimer.current) clearTimeout(holdTimer.current);
    };
  }, []);

  // First visit: the explanation is already on screen, so the system prompt follows it.
  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain && permission.status === 'undetermined') void requestPermission();
  }, [permission, requestPermission]);

  const openLink = useCallback(
    async (link: string) => {
      try {
        await Linking.openURL(link);
      } catch (error) {
        console.log('[scan] open failed', String(error));
        if (mounted.current) notify(t.openFailed);
      }
    },
    [notify],
  );

  /** Take a decoded QR payload, from the camera or from a photo, and show it. A link holds before it opens. */
  const accept = useCallback(
    (data: string) => {
      locked.current = true;
      if (holdTimer.current) clearTimeout(holdTimer.current);
      holdTimer.current = null;
      const link = linkOf(data);
      setScans((list) => addScan(list, data));
      setTorch(false);
      if (!link) {
        setResult({ data, link: null, phase: 'done' });
        return;
      }
      setResult({ data, link, phase: 'holding' });
      holdTimer.current = setTimeout(() => {
        holdTimer.current = null;
        if (!mounted.current) return;
        setResult((current) => (current && current.link === link ? { ...current, phase: 'done' } : current));
        void openLink(link);
      }, HOLD_MS);
    },
    [openLink],
  );

  const onScanned = useCallback(
    ({ data }: { data: string }) => {
      if (locked.current || !data) return;
      accept(data);
    },
    [accept],
  );

  /** Read a QR code from a picture in the photo library. The picture is only decoded, never kept or sent. */
  const pickFromPhotos = async () => {
    if (picking.current) return;
    picking.current = true;
    try {
      const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: false, quality: 1 });
      if (picked.canceled || !picked.assets[0]) return;
      const found = await scanFromURLAsync(picked.assets[0].uri, ['qr']);
      const data = found.find((code) => code.data)?.data;
      if (!mounted.current) return;
      if (data) accept(data);
      else notify(t.photoNoCode);
    } catch (error) {
      console.log('[scan] photo scan failed', String(error));
      if (mounted.current) notify(t.photoFailed);
    } finally {
      picking.current = false;
    }
  };

  const cancelHold = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setResult((current) => (current ? { ...current, phase: 'done' } : current));
  };

  const scanAgain = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setResult(null);
    locked.current = false;
  };

  const copy = async (data: string) => {
    await Clipboard.setStringAsync(data);
    notify(t.copied);
  };

  const showScan = (scan: Scan) => {
    const link = linkOf(scan.data);
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    locked.current = true;
    setTorch(false);
    setResult({ data: scan.data, link, phase: 'done' });
    if (link) void openLink(link);
  };

  const cameraReady = permission?.granted === true;

  return (
    <View style={styles.root}>
      <TopBar theme={theme} title={t.scanTitle} subtitle={t.scanCount(scans.length)} topInset={topInset} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: NAV_HEIGHT + bottomInset + 24 }]} keyboardShouldPersistTaps="handled">
        <View style={[styles.window, { width: windowW, height: windowH, backgroundColor: theme.frame, borderColor: theme.outline }]}>
          {cameraReady && !cameraFailed ? (
            <>
              <CameraView
                key={cameraKey}
                style={StyleSheet.absoluteFill}
                facing="back"
                enableTorch={torch}
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                onBarcodeScanned={result ? undefined : onScanned}
                onMountError={() => setCameraFailed(true)}
              />
              <Corners />
              <Pressable
                onPress={() => setTorch((on) => !on)}
                accessibilityRole="switch"
                accessibilityLabel={t.torch}
                accessibilityState={{ checked: torch }}
                android_ripple={{ color: 'rgba(255,255,255,0.24)' }}
                style={[styles.torch, { backgroundColor: torch ? MARK : 'rgba(20,21,26,0.72)' }]}
              >
                <Icon name="torch" color={torch ? '#14151a' : '#ffffff'} />
              </Pressable>
            </>
          ) : (
            <View style={[styles.gate, { backgroundColor: theme.surface }]}>
              {cameraFailed ? (
                <>
                  <Text style={[styles.gateText, { color: theme.ink }]}>{t.camFailed}</Text>
                  <Button
                    theme={theme}
                    label={t.retry}
                    primary
                    onPress={() => {
                      setCameraFailed(false);
                      setCameraKey((k) => k + 1);
                    }}
                  />
                </>
              ) : permission && !permission.canAskAgain && !permission.granted ? (
                <>
                  <Text style={[styles.gateText, { color: theme.ink }]}>{t.permSettings}</Text>
                  <Button theme={theme} label={t.permOpenSettings} primary onPress={() => void Linking.openSettings()} />
                </>
              ) : (
                <>
                  <Text accessibilityRole="header" style={[styles.gateTitle, { color: theme.ink }]}>
                    {t.permTitle}
                  </Text>
                  <Text style={[styles.gateText, { color: theme.muted }]}>{t.permBody}</Text>
                  {permission ? <Button theme={theme} label={t.permAllow} primary onPress={() => void requestPermission()} /> : null}
                </>
              )}
            </View>
          )}
        </View>

        <View style={styles.actions}>
          <Button theme={theme} label={t.fromPhotos} icon="images" onPress={() => void pickFromPhotos()} />
        </View>

        {result ? (
          <ResultBadge
            theme={theme}
            result={result}
            onCancel={cancelHold}
            onCopy={() => void copy(result.data)}
            onOpen={() => result.link && void openLink(result.link)}
            onAgain={scanAgain}
          />
        ) : (
          <Text style={[styles.hint, { color: theme.muted }]}>{cameraReady && !cameraFailed ? t.scanHint : ' '}</Text>
        )}

        <View style={styles.recentHead}>
          <Text accessibilityRole="header" style={[styles.recentTitle, { color: theme.ink }]}>
            {t.recent}
          </Text>
          {scans.length ? (
            <Pressable
              onPress={() => {
                setScans(clearScans());
                notify(t.cleared);
              }}
              accessibilityRole="button"
              android_ripple={{ color: theme.selected }}
              style={styles.clear}
            >
              <Text style={[styles.clearText, { color: theme.danger }]}>{t.clear}</Text>
            </Pressable>
          ) : null}
        </View>
        {scans.length ? (
          <View style={styles.list}>
            {scans.map((scan) => (
              <ScanRow key={scan.id} theme={theme} scan={scan} onPress={() => showScan(scan)} onDelete={() => setScans((list) => removeScan(list, scan.id))} />
            ))}
          </View>
        ) : (
          <Text style={[styles.empty, { color: theme.muted }]}>{t.noHistory}</Text>
        )}
      </ScrollView>
    </View>
  );
}

/** Four corner marks drawn from the scan icon's own geometry, one small drawing per corner. */
const CORNERS = [
  { style: { top: 16, left: 16 }, d: 'M2 30V2h28' },
  { style: { top: 16, right: 16 }, d: 'M2 2h28v28' },
  { style: { bottom: 16, left: 16 }, d: 'M2 2v28h28' },
  { style: { bottom: 16, right: 16 }, d: 'M30 2v28H2' },
] as const;

function Corners() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {CORNERS.map((corner) => (
        <Svg key={corner.d} width={32} height={32} viewBox="0 0 32 32" style={[styles.corner, corner.style]}>
          <Path d={corner.d} stroke={MARK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      ))}
    </View>
  );
}

function Button({ theme, label, primary, onPress, icon }: { theme: Theme; label: string; primary?: boolean; onPress: () => void; icon?: IconName }) {
  const fg = primary ? theme.onPrimary : theme.ink;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      android_ripple={{ color: primary ? 'rgba(255,255,255,0.24)' : theme.selected }}
      style={[styles.button, primary ? { backgroundColor: theme.primary } : { borderColor: theme.outline, borderWidth: 1 }]}
    >
      {icon ? <Icon name={icon} color={fg} size={20} /> : null}
      <Text style={[styles.buttonText, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

/** What was just read. A link holds for a moment, visibly, before the system opens it. */
function ResultBadge({
  theme,
  result,
  onCancel,
  onCopy,
  onOpen,
  onAgain,
}: {
  theme: Theme;
  result: Result;
  onCancel: () => void;
  onCopy: () => void;
  onOpen: () => void;
  onAgain: () => void;
}) {
  const holding = result.phase === 'holding';
  const host = result.link ? hostOf(result.link) : t.scanText;
  return (
    <View style={[styles.result, { backgroundColor: theme.surface, borderColor: theme.outline }]} accessibilityLiveRegion="polite">
      <InkLabel theme={theme} text={holding ? t.opening(host) : host} />
      <Text selectable numberOfLines={4} style={[styles.resultData, { color: theme.ink }]}>
        {result.data}
      </Text>
      <View style={styles.actions}>
        {holding ? (
          <Button theme={theme} label={t.cancel} primary onPress={onCancel} />
        ) : (
          <>
            {result.link ? <Button theme={theme} label={t.openAgain} icon="open" onPress={onOpen} /> : null}
            <Button theme={theme} label={t.copy} icon="copy" onPress={onCopy} />
            <Button theme={theme} label={t.scanAgain} primary onPress={onAgain} />
          </>
        )}
      </View>
    </View>
  );
}

/** Scanned items wear an Ink label, never a band: bands belong to the user's own images. */
function InkLabel({ theme, text }: { theme: Theme; text: string }) {
  return (
    <View style={[styles.ink, { backgroundColor: theme.ink }]}>
      <Text style={[styles.inkText, { color: theme.bg }]} numberOfLines={1}>
        {text}
      </Text>
    </View>
  );
}

function ScanRow({ theme, scan, onPress, onDelete }: { theme: Theme; scan: Scan; onPress: () => void; onDelete: () => void }) {
  const label = labelOf(scan.data);
  return (
    <View style={[styles.row, { backgroundColor: theme.surface, borderColor: theme.outline }]}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${label}. ${scan.data}. ${ago(scan.at)}`}
        android_ripple={{ color: theme.selected }}
        style={styles.rowMain}
      >
        <InkLabel theme={theme} text={label} />
        <Text numberOfLines={1} style={[styles.rowData, { color: theme.ink }]}>
          {scan.data}
        </Text>
        <Text style={[styles.rowTime, { color: theme.muted }]}>{ago(scan.at)}</Text>
      </Pressable>
      <Pressable
        onPress={onDelete}
        accessibilityRole="button"
        accessibilityLabel={t.deleteScan(label)}
        android_ripple={{ color: theme.selected, borderless: true }}
        style={styles.delete}
      >
        <Icon name="trash" color={theme.muted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 16, gap: 12 },
  window: { borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
  corner: { position: 'absolute' },
  torch: { position: 'absolute', alignSelf: 'center', bottom: 12, width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  gate: { flex: 1, padding: 16, gap: 12, justifyContent: 'center', alignItems: 'flex-start' },
  gateTitle: { fontSize: 18, fontWeight: '700', lineHeight: 24 },
  gateText: { fontSize: 15, lineHeight: 22 },
  hint: { fontSize: 14, lineHeight: 20, minHeight: 20 },
  button: { minHeight: 48, borderRadius: 24, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  buttonText: { fontSize: 15, fontWeight: '600' },
  result: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 12 },
  resultData: { fontSize: 16, lineHeight: 24 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  ink: { alignSelf: 'flex-start', maxWidth: '100%', minHeight: 28, borderRadius: 6, paddingHorizontal: 10, justifyContent: 'center' },
  inkText: { fontSize: 15, fontWeight: '700' },
  recentHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, marginTop: 4 },
  recentTitle: { fontSize: 18, fontWeight: '700' },
  clear: { minHeight: 48, paddingHorizontal: 8, justifyContent: 'center' },
  clearText: { fontSize: 14, fontWeight: '600' },
  list: { gap: 8 },
  empty: { fontSize: 14, lineHeight: 20 },
  row: { minHeight: 80, borderWidth: 1, borderRadius: 12, flexDirection: 'row', alignItems: 'center' },
  rowMain: { flex: 1, gap: 4, padding: 12, paddingRight: 4, minHeight: 80, justifyContent: 'center', alignItems: 'flex-start' },
  rowData: { fontSize: 14, lineHeight: 20, alignSelf: 'stretch' },
  rowTime: { fontSize: 12 },
  delete: { width: 48, height: 48, marginRight: 4, alignItems: 'center', justifyContent: 'center' },
});
