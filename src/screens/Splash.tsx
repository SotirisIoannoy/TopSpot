import { useEffect } from 'react';
import { Logo } from '../components/Logo';
import { preloadPhoto } from '../components/photoStore';
import { SIZES_FULL } from '../lib/photo';
import { useApp } from '../state/AppState';

/** About 1.3 s: the wordmark settles in while a bar fills, then onboarding or the app. */
export function Splash() {
  const { state, dispatch } = useApp();
  const resume = state.resume;
  useEffect(() => {
    // The welcome photo should be decoded by the time the splash ends.
    if (resume === 'welcome') preloadPhoto('sounio', SIZES_FULL);
    const t = window.setTimeout(() => dispatch({ type: 'splashDone' }), 1350);
    return () => clearTimeout(t);
  }, [dispatch, resume]);
  return (
    <div
      role="status"
      aria-label="Loading top spot"
      data-theme="dark"
      className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-ink-black text-on-photo"
    >
      <div className="ts-logo-in">
        <Logo size={40} />
      </div>
      <div className="h-[3px] w-[72px] overflow-hidden" style={{ background: 'rgba(255,255,255,0.18)' }}>
        <div className="ts-load h-full w-full bg-accent" />
      </div>
    </div>
  );
}
