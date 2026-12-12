import { encode } from 'uqr';

const MODULE_PX = 8;
const QUIET_MODULES = 4;

let crcTable: Uint32Array | undefined;
function crc32(bytes: Uint8Array): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function adler32(bytes: Uint8Array): number {
  let a = 1;
  let b = 0;
  for (let i = 0; i < bytes.length; i++) {
    a = (a + bytes[i]) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

function u32(n: number): number[] {
  return [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const typeBytes = Uint8Array.from(type, (ch) => ch.charCodeAt(0));
  const body = new Uint8Array(typeBytes.length + data.length);
  body.set(typeBytes, 0);
  body.set(data, typeBytes.length);
  const out = new Uint8Array(4 + body.length + 4);
  out.set(u32(data.length), 0);
  out.set(body, 4);
  out.set(u32(crc32(body)), 4 + body.length);
  return out;
}

/** Encode 8-bit grayscale pixels as a PNG using stored (uncompressed) deflate blocks. */
function grayPng(width: number, height: number, pixels: Uint8Array): Uint8Array {
  const raw = new Uint8Array((width + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width + 1)] = 0; // filter: none
    raw.set(pixels.subarray(y * width, (y + 1) * width), y * (width + 1) + 1);
  }
  const blocks: number[] = [0x78, 0x01];
  const parts: Uint8Array[] = [];
  for (let off = 0; off < raw.length; off += 65535) {
    const len = Math.min(65535, raw.length - off);
    const last = off + len >= raw.length ? 1 : 0;
    parts.push(Uint8Array.from([last, len & 0xff, len >>> 8, ~len & 0xff, (~len >>> 8) & 0xff]));
    parts.push(raw.subarray(off, off + len));
  }
  const tail = u32(adler32(raw));
  const header = Uint8Array.from(blocks);
  const total = header.length + parts.reduce((s, p) => s + p.length, 0) + tail.length;
  const z = new Uint8Array(total);
  let p = 0;
  z.set(header, p);
  p += header.length;
  for (const part of parts) {
    z.set(part, p);
    p += part.length;
  }
  z.set(tail, p);

  const ihdr = Uint8Array.from([...u32(width), ...u32(height), 8, 0, 0, 0, 0]);
  const sig = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const pieces = [sig, chunk('IHDR', ihdr), chunk('IDAT', z), chunk('IEND', new Uint8Array(0))];
  const out = new Uint8Array(pieces.reduce((s, x) => s + x.length, 0));
  let q = 0;
  for (const piece of pieces) {
    out.set(piece, q);
    q += piece.length;
  }
  return out;
}

/** Render text as a black-on-white QR code PNG with a quiet zone. */
export function qrPng(text: string): Uint8Array {
  const { data, size } = encode(text, { ecc: 'M', border: 0 });
  const modules = size + QUIET_MODULES * 2;
  const px = modules * MODULE_PX;
  const pixels = new Uint8Array(px * px).fill(255);
  for (let my = 0; my < size; my++) {
    for (let mx = 0; mx < size; mx++) {
      if (!data[my][mx]) continue;
      const x0 = (mx + QUIET_MODULES) * MODULE_PX;
      const y0 = (my + QUIET_MODULES) * MODULE_PX;
      for (let dy = 0; dy < MODULE_PX; dy++) {
        pixels.fill(0, (y0 + dy) * px + x0, (y0 + dy) * px + x0 + MODULE_PX);
      }
    }
  }
  return grayPng(px, px, pixels);
}
