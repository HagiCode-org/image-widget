import { File, Paths } from 'expo-file-system';
import { renderSVG } from 'uqr';

export const ENTRIES = [
  { id: 'linkedin', label: 'LinkedIn', text: 'https://www.linkedin.com/in/example' },
  { id: 'wechat', label: 'WeChat', text: 'https://u.wechat.com/EXAMPLE' },
  { id: 'site', label: 'Site', text: 'https://hagicode.com' },
];

export function qrSvg(text: string): string {
  return renderSVG(text, { ecc: 'M', border: 2, whiteColor: '#ffffff', blackColor: '#000000' });
}

// The widget task handler runs headless, so the selected index lives in a file.
const stateFile = () => new File(Paths.document, 'qr-widget-state.json');

export function readIndex(): number {
  try {
    const file = stateFile();
    if (!file.exists) return 0;
    const value = JSON.parse(file.textSync()).index;
    return Number.isInteger(value) ? value : 0;
  } catch (error) {
    console.log('[qr] readIndex failed', String(error));
    return 0;
  }
}

export function writeIndex(index: number): void {
  const file = stateFile();
  if (!file.exists) file.create();
  file.write(JSON.stringify({ index }));
}
