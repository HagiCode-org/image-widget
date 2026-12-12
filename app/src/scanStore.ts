import { File, Paths } from 'expo-file-system';

import { t } from './strings';

// The last scans, kept on this phone only. Nothing here is sent anywhere.
export const MAX_SCANS = 10;

export type Scan = { id: string; data: string; at: number };

const scansFile = () => new File(Paths.document, 'image-widget-scans.json');

export function readScans(): Scan[] {
  try {
    const file = scansFile();
    if (!file.exists) return [];
    const list = JSON.parse(file.textSync()) as Scan[];
    return Array.isArray(list) ? list.filter((s) => typeof s?.data === 'string').slice(0, MAX_SCANS) : [];
  } catch (error) {
    console.log('[scan] readScans failed', String(error));
    return [];
  }
}

function writeScans(list: Scan[]): Scan[] {
  try {
    const file = scansFile();
    if (!file.exists) file.create();
    file.write(JSON.stringify(list));
  } catch (error) {
    console.log('[scan] writeScans failed', String(error));
  }
  return list;
}

/** Newest first; the same content moves to the top instead of repeating. */
export function addScan(list: Scan[], data: string): Scan[] {
  const now = Date.now();
  const rest = list.filter((s) => s.data !== data);
  return writeScans([{ id: `${now}-${Math.random().toString(36).slice(2, 7)}`, data, at: now }, ...rest].slice(0, MAX_SCANS));
}

export const removeScan = (list: Scan[], id: string): Scan[] => writeScans(list.filter((s) => s.id !== id));
export const clearScans = (): Scan[] => writeScans([]);

/** Only an http or https address counts as a link; anything else is shown, never opened. */
export function linkOf(data: string): string | null {
  const text = data.trim();
  if (/\s/.test(text) || !/^https?:\/\/[^/?#]+/i.test(text)) return null;
  return text;
}

/**
 * The host the system will really open. The text between "//" and the next "/", "?" or "#" can carry
 * `name@` in front of the host (https://example.com@other.test), so everything up to the last "@" is dropped.
 */
export function hostOf(link: string): string {
  const authority = link.replace(/^https?:\/\//i, '').split(/[/?#]/)[0];
  const host = authority.slice(authority.lastIndexOf('@') + 1).replace(/:\d+$/, '');
  return host.replace(/^www\./i, '') || link;
}

export function labelOf(data: string): string {
  const link = linkOf(data);
  return link ? hostOf(link) : t.scanText;
}

export function ago(at: number, now = Date.now()): string {
  const minutes = Math.floor((now - at) / 60000);
  if (minutes < 1) return t.agoNow;
  if (minutes < 60) return t.agoMinutes(minutes);
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t.agoHours(hours);
  return t.agoDays(Math.floor(hours / 24));
}
