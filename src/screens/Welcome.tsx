import { BY_ID } from '../data/spots';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { Scene } from '../components/Scene';
import { useApp } from '../state/AppState';

export function Welcome() {
  const { dispatch } = useApp();
  return (
    <div className="ts-fade absolute inset-0 bg-[#0a0a0a] text-[color:var(--on-photo)]" data-theme="dark">
      <Scene spot={BY_ID.sounio} />
      <div
        className="absolute inset-x-0 bottom-0 h-[66%]"
        style={{ background: 'linear-gradient(to top, #0a0a0a 0%, #0a0a0a 38%, rgba(10,10,10,0) 100%)' }}
      />
      <div className="absolute left-6 top-6">
        <Logo size={26} />
      </div>
      <div className="absolute inset-x-6 bottom-9 flex flex-col gap-[14px]">
        <h1 className="m-0 text-[40px] font-extrabold leading-[42px] tracking-[-0.02em]">Greece, one exact spot at a time.</h1>
        <p className="m-0 max-w-[34ch] text-[15px] leading-[22px] text-[#d4d4cf]">
          Every photo is taken inside the app, on location. Swipe through them and top spot learns what you like.
        </p>
        <div className="mt-[14px]">
          <Button variant="primary" block onClick={() => dispatch({ type: 'go', screen: 'calib' })}>
            teach it my taste
          </Button>
        </div>
      </div>
    </div>
  );
}
