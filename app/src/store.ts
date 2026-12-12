import { File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';

import { t } from './strings';

// The widget task handler runs headless and ImageWidget accepts only require() ids, http(s) URLs and
// `data:image` URIs, never a file:// URI. So every picked image is downscaled to a JPEG and kept as a
// base64 text file; the widget reads that file and builds the data URI.
export const MAX_SIDE = 960;
export const MAX_IMAGES = 10;

export type BandId = 'navy' | 'red' | 'yellow' | 'green' | 'violet';
export const BAND_IDS: BandId[] = ['navy', 'red', 'yellow', 'green', 'violet'];

export type StoredImage = { id: string; label: string; width: number; height: number; bytes: number; band?: BandId };
export type State = { index: number; images: StoredImage[] };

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

/** The widget reads the same files, so this cache only serves the app's own screens. */
const uriCache = new Map<string, string>();

export function readDataUri(id: string): string | undefined {
  const cached = uriCache.get(id);
  if (cached) return cached;
  try {
    const file = imageFile(id);
    if (!file.exists) return undefined;
    const uri = `data:image/jpeg;base64,${file.textSync()}`;
    uriCache.set(id, uri);
    return uri;
  } catch (error) {
    console.log('[img] readDataUri failed', id, String(error));
    return undefined;
  }
}

/** The first band no image uses yet; the five bands cycle when more than five images exist. */
export function nextBand(images: StoredImage[]): BandId {
  const used = new Set(images.map((image) => image.band));
  return BAND_IDS.find((band) => !used.has(band)) ?? BAND_IDS[images.length % BAND_IDS.length];
}

/** The picked file's name without its extension. The system photo picker often hands out a bare media id (1000017035), which says nothing, so those get "Image n". */
export function displayName(fileName: string | null | undefined, n: number): string {
  const base = (fileName ?? '').replace(/\.[A-Za-z0-9]{2,5}$/, '').trim();
  return !base || /^\d+$/.test(base) ? t.imageN(n) : base.slice(0, 40);
}

type Processed = { id: string; width: number; height: number; bytes: number; label: string };

async function processAsset(asset: ImagePicker.ImagePickerAsset, id: string, n: number): Promise<Processed> {
  const landscape = asset.width >= asset.height;
  const context = ImageManipulator.manipulate(asset.uri);
  context.resize(landscape ? { width: MAX_SIDE } : { height: MAX_SIDE });
  const rendered = await context.renderAsync();
  const saved = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
  if (!saved.base64) throw new Error('no base64 returned');
  const file = imageFile(id);
  if (!file.exists) file.create();
  file.write(saved.base64);
  uriCache.delete(id);
  return { id, width: saved.width, height: saved.height, bytes: saved.base64.length, label: displayName(asset.fileName, n) };
}

const newId = (i: number) => `${Date.now().toString(36)}-${i}`;

/** Open the photo library and append the picked images, up to the free slots. */
export async function addImages(): Promise<{ state: State; added: number; skipped: number }> {
  const current = readState();
  const free = MAX_IMAGES - current.images.length;
  if (free <= 0) return { state: current, added: 0, skipped: 0 };
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    selectionLimit: free,
    orderedSelection: true,
    quality: 1,
  });
  if (result.canceled) return { state: current, added: 0, skipped: 0 };

  const images = [...current.images];
  let skipped = 0;
  let added = 0;
  for (const [i, asset] of result.assets.slice(0, free).entries()) {
    try {
      const done = await processAsset(asset, newId(i), images.length + 1);
      images.push({ id: done.id, label: done.label, width: done.width, height: done.height, bytes: done.bytes, band: nextBand(images) });
      added += 1;
    } catch (error) {
      console.log('[img] store failed', asset.uri, String(error));
      skipped += 1;
    }
  }
  const state = { index: current.index, images };
  writeState(state);
  return { state, added, skipped };
}

/** Pick one image and put it in the place of `id`, keeping its name and band. Returns false when cancelled or failed. */
export async function replaceImage(id: string): Promise<{ state: State; ok: boolean; cancelled: boolean }> {
  const current = readState();
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: false, quality: 1 });
  if (result.canceled || !result.assets[0]) return { state: current, ok: false, cancelled: true };
  try {
    const done = await processAsset(result.assets[0], id, current.images.findIndex((image) => image.id === id) + 1);
    const images = current.images.map((image) => (image.id === id ? { ...image, width: done.width, height: done.height, bytes: done.bytes } : image));
    const state = { ...current, images };
    writeState(state);
    return { state, ok: true, cancelled: false };
  } catch (error) {
    console.log('[img] replace failed', id, String(error));
    return { state: current, ok: false, cancelled: false };
  }
}

export function updateImage(id: string, patch: Partial<Pick<StoredImage, 'label' | 'band'>>): State {
  const current = readState();
  const state = { ...current, images: current.images.map((image) => (image.id === id ? { ...image, ...patch } : image)) };
  writeState(state);
  return state;
}

/** Move an image one place; the widget keeps showing the same image. */
export function moveImage(id: string, delta: -1 | 1): State {
  const current = readState();
  const from = current.images.findIndex((image) => image.id === id);
  const to = from + delta;
  if (from < 0 || to < 0 || to >= current.images.length) return current;
  const showing = current.images[current.index % current.images.length]?.id;
  const images = [...current.images];
  [images[from], images[to]] = [images[to], images[from]];
  const index = Math.max(0, images.findIndex((image) => image.id === showing));
  const state = { index, images };
  writeState(state);
  return state;
}

export type Removed = { image: StoredImage; position: number };

/** Take an image out of the set but keep its file, so a short undo window can put it back. */
export function removeImage(id: string): { state: State; removed?: Removed } {
  const current = readState();
  const position = current.images.findIndex((image) => image.id === id);
  if (position < 0) return { state: current };
  const showing = current.images[current.index % current.images.length]?.id;
  const images = current.images.filter((image) => image.id !== id);
  let index = images.findIndex((image) => image.id === showing);
  if (index < 0) index = images.length ? Math.min(position, images.length - 1) : 0;
  const state = { index, images };
  writeState(state);
  return { state, removed: { image: current.images[position], position } };
}

export function restoreImage({ image, position }: Removed): State {
  const current = readState();
  const images = [...current.images];
  images.splice(Math.min(position, images.length), 0, image);
  const state = { ...current, images };
  writeState(state);
  return state;
}

/** Delete the file of a removed image for good, once the undo window has passed. */
export function purgeImage(id: string): void {
  try {
    const file = imageFile(id);
    if (file.exists) file.delete();
  } catch (error) {
    console.log('[img] purge failed', id, String(error));
  }
  uriCache.delete(id);
}

/** Step the widget's current image; the widget itself does the same on `<` and `>`. */
export function stepIndex(delta: -1 | 1): State {
  const current = readState();
  const count = current.images.length;
  if (!count) return current;
  const state = { ...current, index: (((current.index + delta) % count) + count) % count };
  writeState(state);
  return state;
}
