import { useEffect } from 'react';
import { Logo } from '../components/Logo';
import { useApp } from '../state/AppState';

/** About 1.3 s: the wordmark settles in while a bar fills, then onboarding or the app. */
export function Splash() {
  const { dispatch } = useApp();
  useEffect(() => {
    const t = window.setTimeout(() => dispatch({ type: 'splashDone' }), 1350);
    return () => clearTimeout(t);
  }, [dispatch]);
  return (
    <div
      role="status"
      aria-label="Loading top spot"
      data-theme="dark"
      className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-[22px] bg-[#0a0a0a] text-white"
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
