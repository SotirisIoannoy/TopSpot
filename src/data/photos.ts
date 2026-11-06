/**
 * Real photos for spots and for the simulated camera. Until an id has an entry here, the app
 * draws the spot's postcard illustration instead (and shows no credit).
 *
 * Files: `public/photos/<id>-<width>.webp` at 240, 640 and 1080 px wide (portrait 9:16), e.g.
 * `public/photos/sounio-1080.webp`. When the source could not give 1080 px, the largest file is
 * named with its real width (`maxW`, e.g. `sounio-960.webp`). Keys are spot ids from
 * `src/data/spots.ts`, or the viewfinder ids in `VIEWFINDER_PHOTOS`.
 *
 * Only open licences that allow cropping: CC0, public domain, CC BY, CC BY-SA. The README
 * carries the full credits list.
 */
export interface PhotoMeta {
  /** Width of the largest file (1080, or maxW). */
  w: number;
  /** Height of the largest file. */
  h: number;
  /** Only when the source could not give 1080 px; the largest file is named with this width. */
  maxW?: 720 | 810 | 960;
  /** Focal point as object-position in %, of the 9:16 crop. Default [50, 45]. */
  focus: [number, number];
  /** Dominant (mean) colour of the crop, #rrggbb. Shown while the photo loads. */
  color: string;
  author: string;
  /** Short form: 'CC BY-SA 4.0', 'CC BY 2.0', 'CC0', 'public domain'. */
  licence: string;
  /** Deed URL (absent for public domain). */
  licenceUrl?: string;
  /** Wikimedia Commons file page URL. */
  source: string;
  /** File title without "File:" and extension. */
  title: string;
  /** True when the crop or a resize changed the framing. */
  cropped: boolean;
}

export const PHOTOS: Record<string, PhotoMeta> = {};

/** Photos for the simulated camera, one per entry of GPS_FIXES in src/data/spots.ts (same order). */
export const VIEWFINDER_PHOTOS = ['vf-hydra', 'vf-pelion', 'vf-kalamata', 'vf-ikaria'] as const;
