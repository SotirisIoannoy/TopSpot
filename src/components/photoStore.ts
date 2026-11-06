import { useSyncExternalStore } from 'react';
import { PHOTOS, type PhotoMeta } from '../data/photos';
import { photoSrc, photoSrcSet } from '../lib/photo';

// What the app knows about each photo in this session: which ones failed to load (they fall
// back to the postcard, with no credit) and which ones are already decoded at a given `sizes`
// (they appear at once, with no second fade-in, e.g. when the next card becomes the top card).

export const PHOTO_BASE = import.meta.env.BASE_URL;

/** Which photo a spot shows: an explicit id, else spot.photo (uploads), else the spot id. */
export const photoIdOf = (spot: { id?: string; photo?: string }, photo?: string) => photo ?? spot.photo ?? spot.id;

const failed = new Set<string>();
const decoded = new Set<string>();
const pending = new Set<string>();
const listeners = new Set<() => void>();

export const decodedKey = (id: string, sizes: string) => id + '|' + sizes;
export const isDecoded = (key: string) => decoded.has(key);
export const markDecoded = (key: string) => { decoded.add(key); };

export function markFailed(id: string) {
  if (failed.has(id)) return;
  failed.add(id);
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

/** The photo for an id, or undefined when there is none or it failed to load. */
export function usePhotoMeta(id: string | undefined): PhotoMeta | undefined {
  const isFailed = useSyncExternalStore(subscribe, () => !!id && failed.has(id));
  return id && !isFailed ? PHOTOS[id] : undefined;
}

/**
 * Fetch and decode a photo before it is shown. Same srcset and sizes as the real <img>, so the
 * browser picks the same file and the later render is a cache hit.
 */
export function preloadPhoto(id: string | undefined, sizes: string) {
  const meta = id ? PHOTOS[id] : undefined;
  if (!id || !meta || failed.has(id) || typeof Image === 'undefined') return;
  const key = decodedKey(id, sizes);
  if (decoded.has(key) || pending.has(key)) return;
  pending.add(key);
  const img = new Image();
  img.decoding = 'async';
  img.sizes = sizes;
  img.srcset = photoSrcSet(id, meta, PHOTO_BASE);
  img.src = photoSrc(id, PHOTO_BASE);
  img
    .decode()
    .then(() => { decoded.add(key); })
    .catch(() => {})
    .finally(() => { pending.delete(key); });
}
