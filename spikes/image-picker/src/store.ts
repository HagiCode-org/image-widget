import { File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';

// The widget task handler runs headless and ImageWidget accepts only require() ids, http(s) URLs and
// `data:image` URIs, never a file:// URI. So every picked image is downscaled to a JPEG and kept as a
// base64 text file; the widget reads that file and builds the data URI.
export const MAX_SIDE = 960;
export const MAX_IMAGES = 10;

export type StoredImage = { id: string; label: string; width: number; height: number; bytes: number };
type State = { index: number; images: StoredImage[] };

const stateFile = () => new File(Paths.document, 'image-widget-state.json');
const imageFile = (id: string) => new File(Paths.document, `image-widget-${id}.b64`);

export function readState(): State {
  try {
    const file = stateFile();
    if (!file.exists) return { index: 0, images: [] };
    const state = JSON.parse(file.textSync()) as State;
    return { index: Number.isInteger(state.index) ? state.index : 0, images: state.images ?? [] };
  } catch (error) {
    console.log('[img] readState failed', String(error));
    return { index: 0, images: [] };
  }
}

export function writeState(state: State): void {
  const file = stateFile();
  if (!file.exists) file.create();
  file.write(JSON.stringify(state));
}

export function readDataUri(id: string): string | undefined {
  try {
    const file = imageFile(id);
    return file.exists ? `data:image/jpeg;base64,${file.textSync()}` : undefined;
  } catch (error) {
    console.log('[img] readDataUri failed', id, String(error));
    return undefined;
  }
}

export function clearAll(): void {
  for (const image of readState().images) {
    const file = imageFile(image.id);
    if (file.exists) file.delete();
  }
  writeState({ index: 0, images: [] });
}

/** Open the photo library, let the user pick several images and replace the stored set. */
export async function pickAndStore(): Promise<{ stored: StoredImage[]; skipped: number }> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    selectionLimit: MAX_IMAGES,
    orderedSelection: true,
    quality: 1,
  });
  if (result.canceled) return { stored: readState().images, skipped: 0 };

  clearAll();
  const stored: StoredImage[] = [];
  let skipped = 0;
  for (const [i, asset] of result.assets.entries()) {
    try {
      const landscape = asset.width >= asset.height;
      const context = ImageManipulator.manipulate(asset.uri);
      context.resize(landscape ? { width: MAX_SIDE } : { height: MAX_SIDE });
      const rendered = await context.renderAsync();
      const saved = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
      if (!saved.base64) throw new Error('no base64 returned');
      const id = `${Date.now().toString(36)}-${i}`;
      const file = imageFile(id);
      if (!file.exists) file.create();
      file.write(saved.base64);
      stored.push({ id, label: asset.fileName ?? `Image ${i + 1}`, width: saved.width, height: saved.height, bytes: saved.base64.length });
    } catch (error) {
      console.log('[img] store failed', asset.uri, String(error));
      skipped += 1;
    }
  }
  writeState({ index: 0, images: stored });
  return { stored, skipped };
}
