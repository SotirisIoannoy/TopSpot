import { useEffect } from 'react';
import { BY_ID, CALIBRATION } from '../data/spots';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { Photo, PhotoCredit } from '../components/Photo';
import { preloadPhoto, usePhotoMeta } from '../components/photoStore';
import { SIZES_FULL } from '../lib/photo';
import { useApp } from '../state/AppState';

export function Welcome() {
  const { dispatch } = useApp();
  const hasPhoto = !!usePhotoMeta('sounio');
  // The first calibration cards should be ready before "teach it my taste" is tapped.
  useEffect(() => { CALIBRATION.slice(0, 3).forEach((id) => preloadPhoto(id, SIZES_FULL)); }, []);

  return (
    <div className="ts-fade absolute inset-0 bg-ink-black text-on-photo" data-theme="dark">
      <Photo spot={BY_ID.sounio} sizes={SIZES_FULL} priority="high" />
      <div className="ts-scrim-card-top absolute inset-x-0 top-0 h-[120px]" />
      <div className="absolute inset-x-0 bottom-0 h-[70%]" style={{ background: 'var(--scrim-welcome)' }} />
      <div className="ts-on-photo absolute left-6 top-6">
        <Logo size={26} />
      </div>
      {/* With a photo, its credit sits under the button, so the block starts lower. */}
      <div className={'absolute inset-x-6 flex flex-col gap-3 ' + (hasPhoto ? 'bottom-5' : 'bottom-9')}>
        <h1 className="m-0 text-balance text-[40px] font-extrabold leading-[42px] tracking-[-0.02em]">Greece, one exact spot at a time.</h1>
        <p className="m-0 max-w-[34ch] text-pretty text-[15px] leading-[22px] text-on-photo-muted">
          Every photo is taken inside the app, on location. Swipe through them and top spot learns what you like.
        </p>
        <div className="mt-4 flex flex-col gap-1">
          <Button variant="primary" block onClick={() => dispatch({ type: 'go', screen: 'calib' })}>
            teach it my taste
          </Button>
          <PhotoCredit id="sounio" />
        </div>
      </div>
    </div>
  );
}
