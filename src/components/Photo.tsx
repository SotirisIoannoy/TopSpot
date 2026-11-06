import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import type { PhotoMeta } from '../data/photos';
import { creditLabel, creditTail, focusPosition, photoSrc, photoSrcSet } from '../lib/photo';
import { Scene, type SceneSpot } from './Scene';
import { PHOTO_BASE, decodedKey, photoIdOf, isDecoded, markDecoded, markFailed, usePhotoMeta } from './photoStore';

// One primitive for every image of a spot. The box (sized by its parent, so there is no layout
// shift) shows the photo's dominant colour at once; the photo fades in once decoded, or appears
// at once if it already is. No photo, or a photo that fails: the postcard illustration.

type Priority = 'high' | 'eager' | 'lazy';

interface Props {
  spot: SceneSpot;
  /** Photo id; defaults to spot.photo, then spot.id. */
  photo?: string;
  /** Which width the browser should pick, per context (see the design spec, 2.4). */
  sizes: string;
  /** high: the photo the screen is about. eager: shown at once but not first. lazy: lists. */
  priority?: Priority;
  /** Overlay credit line at the bottom-right or top-right corner, over its own short scrim. */
  credit?: 'bottom' | 'top';
}

export function Photo({ spot, photo, sizes, priority = 'lazy', credit }: Props) {
  const id = photoIdOf(spot, photo);
  const meta = usePhotoMeta(id);
  const [failedHere, setFailedHere] = useState(false);
  if (!id || !meta) {
    // A failure seen by this box fades the postcard in; one known from before just shows it.
    return failedHere ? <div className="ts-fade absolute inset-0"><Scene spot={spot} /></div> : <Scene spot={spot} />;
  }
  return (
    <div aria-hidden={credit ? undefined : true} className="absolute inset-0 overflow-hidden" style={{ background: meta.color }}>
      <PhotoImg
        key={id + '|' + sizes}
        id={id}
        meta={meta}
        sizes={sizes}
        priority={priority}
        onError={() => { setFailedHere(true); markFailed(id); }}
      />
      {credit && (
        <>
          <div aria-hidden className={'pointer-events-none absolute inset-x-0 h-[72px] ' + (credit === 'top' ? 'top-0 ts-scrim-credit-top' : 'bottom-0 ts-scrim-credit')} />
          <CreditLink id={id} meta={meta} variant={credit} />
        </>
      )}
    </div>
  );
}

function PhotoImg({ id, meta, sizes, priority, onError }: { id: string; meta: PhotoMeta; sizes: string; priority: Priority; onError: () => void }) {
  const key = decodedKey(id, sizes);
  const ref = useRef<HTMLImageElement>(null);
  const [shown, setShown] = useState<'no' | 'instant' | 'fade'>(() => (isDecoded(key) ? 'instant' : 'no'));

  // Already in the cache (the next card becoming the top card, a hero seen a moment ago):
  // show it before the first paint, with no fade.
  useLayoutEffect(() => {
    const img = ref.current;
    if (shown === 'no' && img && img.complete && img.naturalWidth > 0) {
      markDecoded(key);
      setShown('instant');
    }
    // Only on mount: later loads go through onLoad.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onLoad = () => {
    const img = ref.current;
    if (!img || shown !== 'no') return;
    img
      .decode()
      .catch(() => {})
      .then(() => {
        markDecoded(key);
        setShown((s) => (s === 'no' ? 'fade' : s));
      });
  };

  // React 18 does not know fetchPriority yet; the lowercase attribute passes through.
  const fetchAttr = { fetchpriority: priority === 'high' ? 'high' : 'auto' } as Record<string, string>;

  return (
    <img
      ref={ref}
      src={photoSrc(id, PHOTO_BASE)}
      srcSet={photoSrcSet(id, meta, PHOTO_BASE)}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt=""
      aria-hidden
      draggable={false}
      loading={priority === 'lazy' ? 'lazy' : 'eager'}
      decoding="async"
      {...fetchAttr}
      onLoad={onLoad}
      onError={onError}
      data-shown={shown}
      className={'ts-photo absolute inset-0 h-full w-full object-cover' + (shown === 'fade' ? ' ts-photo-fade' : '')}
      style={{ objectPosition: focusPosition(meta), opacity: shown === 'no' ? 0 : 1 }}
    />
  );
}

/** "sample photo {author} · {licence} · cropped", one link to the Commons file page, 44 px tall. */
function CreditLink({ id, meta, variant }: { id: string; meta: PhotoMeta; variant: 'bottom' | 'top' | 'inline' }) {
  return (
    <a
      href={meta.source}
      target="_blank"
      rel="noopener"
      aria-label={creditLabel(meta)}
      data-credit={id}
      className={'ts-credit ts-credit-' + variant}
    >
      <span className="ts-credit-pre">sample photo</span>
      <span className="ts-credit-author">{meta.author}</span>
      <span className="flex-none">{'· ' + creditTail(meta)}</span>
      <ArrowUpRight size={11} weight="bold" className="flex-none" aria-hidden />
    </a>
  );
}

/** The credit line outside the photo (welcome: under the button). Nothing when there is no photo. */
export function PhotoCredit({ id }: { id: string }) {
  const meta = usePhotoMeta(id);
  return meta ? <CreditLink id={id} meta={meta} variant="inline" /> : null;
}
