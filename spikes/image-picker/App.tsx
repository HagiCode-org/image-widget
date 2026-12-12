import React, { useState } from 'react';
import { Button, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { requestWidgetUpdate } from 'react-native-android-widget';

import { PhotoWidget } from './src/ImageWidget';
import { clearAll, pickAndStore, readDataUri, readState, type StoredImage } from './src/store';

async function refreshWidget(): Promise<string> {
  const state = readState();
  let found = true;
  await requestWidgetUpdate({
    widgetName: 'ImageWidget',
    renderWidget: (info) => <PhotoWidget index={state.index} images={state.images} width={info.width} height={info.height} />,
    widgetNotFound: () => {
      found = false;
    },
  });
  return found ? 'widget refreshed' : 'no ImageWidget on the home screen yet';
}

export default function App() {
  const [images, setImages] = useState<StoredImage[]>(() => readState().images);
  const [status, setStatus] = useState('idle');

  const run = async (label: string, work: () => Promise<string | void>) => {
    setStatus(`${label}...`);
    try {
      setStatus((await work()) || label);
    } catch (error) {
      setStatus(`error: ${String(error)}`);
    }
  };

  const pick = () =>
    run('pick', async () => {
      const { stored, skipped } = await pickAndStore();
      setImages(stored);
      const note = skipped ? ` (${skipped} skipped)` : '';
      return `${stored.length} image(s) stored${note}; ${await refreshWidget()}`;
    });

  const clear = () =>
    run('clear', async () => {
      clearAll();
      setImages([]);
      return `cleared; ${await refreshWidget()}`;
    });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Image widget spike (image picker)</Text>
      <Button title="Pick images from the photo library" onPress={pick} />
      <Button title="Refresh widget" onPress={() => run('refresh', refreshWidget)} />
      <Button title="Clear images" onPress={clear} />
      <Text>{status}</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {images.map((image) => (
          <View key={image.id} style={styles.row}>
            <Image source={{ uri: readDataUri(image.id) }} style={styles.thumb} resizeMode="cover" />
            <Text style={styles.meta}>
              {image.label}
              {'\n'}
              {image.width}x{image.height}, {Math.round((image.bytes * 3) / 4 / 1024)} KB
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 48, paddingHorizontal: 24, gap: 12 },
  title: { fontSize: 18, fontWeight: '600' },
  list: { gap: 8, paddingBottom: 24 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: { width: 64, height: 64, borderRadius: 8, backgroundColor: '#ddd' },
  meta: { flex: 1, fontSize: 12 },
});
