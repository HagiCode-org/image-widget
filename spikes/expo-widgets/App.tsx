import { File } from 'expo-file-system';
import { widgetsDirectory } from 'expo-widgets';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

import { qrPng } from './src/qr';
import QrWidget from './widgets/QrWidget';

const ENTRIES = [
  { id: 'linkedin', label: 'LinkedIn', text: 'https://www.linkedin.com/in/example' },
  { id: 'wechat', label: 'WeChat', text: 'https://u.wechat.com/EXAMPLE' },
  { id: 'site', label: 'Site', text: 'https://hagicode.com' },
];

export default function App() {
  const [status, setStatus] = useState('idle');

  const publish = () => {
    try {
      if (!widgetsDirectory) throw new Error('widgetsDirectory is null');
      const uris = ENTRIES.map((entry) => {
        const file = new File(widgetsDirectory!, `qr-${entry.id}.png`);
        if (file.exists) file.delete();
        file.create();
        file.write(qrPng(entry.text));
        return file.uri;
      });
      QrWidget.updateSnapshot({ index: 0, labels: ENTRIES.map((e) => e.label), uris });
      setStatus(`published ${uris.length} codes\n${uris[0]}`);
    } catch (error) {
      setStatus(`error: ${String(error)}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR widget spike (expo-widgets)</Text>
      <Button title="Publish QR codes to widget" onPress={publish} />
      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { fontSize: 18, fontWeight: '600' },
  status: { fontSize: 12 },
});
