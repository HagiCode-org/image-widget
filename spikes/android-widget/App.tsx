import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { requestWidgetUpdate } from 'react-native-android-widget';

import { QrWidget } from './src/QrWidget';
import { readIndex } from './src/entries';

export default function App() {
  const [status, setStatus] = useState('idle');

  const refresh = async () => {
    try {
      await requestWidgetUpdate({
        widgetName: 'QrWidget',
        renderWidget: () => <QrWidget index={readIndex()} />,
        widgetNotFound: () => setStatus('no QrWidget on the home screen yet'),
      });
      setStatus('widget refreshed');
    } catch (error) {
      setStatus(`error: ${String(error)}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR widget spike (react-native-android-widget)</Text>
      <Button title="Refresh widget" onPress={refresh} />
      <Text>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { fontSize: 18, fontWeight: '600' },
});
