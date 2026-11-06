// Pure helpers for spot photos: file names, srcset and the credit line. No DOM, no React.

import type { PhotoMeta } from '../data/photos';

/** The widths every photo is delivered at. The largest is 1080, or maxW when the source was smaller. */
export const PHOTO_WIDTHS = [240, 640, 1080] as const;

/** Full-bleed photos (swipe card, heroes): the app column is 390 px wide from 520 px up. */
export const SIZES_FULL = '(min-width: 520px) 390px, 100vw';

export function photoWidths(meta: Pick<PhotoMeta, 'maxW'>): number[] {
  return meta.maxW ? [240, 640, meta.maxW] : [...PHOTO_WIDTHS];
}

/** `<base>photos/<id>-<width>.webp`; base is Vite's BASE_URL ('/' by default). */
export function photoUrl(id: string, width: number, base = '/'): string {
  return (base.endsWith('/') ? base : base + '/') + 'photos/' + id + '-' + width + '.webp';
}

export function photoSrcSet(id: string, meta: Pick<PhotoMeta, 'maxW'>, base = '/'): string {
  return photoWidths(meta).map((w) => photoUrl(id, w, base) + ' ' + w + 'w').join(', ');
}

/** The fallback src for browsers without srcset: the middle width. */
export function photoSrc(id: string, base = '/'): string {
  return photoUrl(id, 640, base);
}

/** object-position for the focal point. */
export function focusPosition(meta: Pick<PhotoMeta, 'focus'>): string {
  const [x, y] = meta.focus;
  return x + '% ' + y + '%';
}

/** "CC BY-SA 4.0 · cropped" (the part after the author in the credit line). */
export function creditTail(meta: Pick<PhotoMeta, 'licence' | 'cropped'>): string {
  return meta.licence + (meta.cropped ? ' · cropped' : '');
}

/** Screen reader label for the credit link. */
export function creditLabel(meta: Pick<PhotoMeta, 'author' | 'licence' | 'cropped'>): string {
  return 'Sample photo by ' + meta.author + ', ' + meta.licence + (meta.cropped ? ', cropped' : '') + '. Opens Wikimedia Commons.';
}
