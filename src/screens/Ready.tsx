import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { TasteTop } from '../components/TasteBars';
import { useApp } from '../state/AppState';

export function Ready() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  return (
    <div className="ts-enter absolute inset-0 flex flex-col gap-7 bg-bg px-6 pb-9 pt-7">
      <Logo size={26} />
      <div className="mt-10 flex flex-col gap-2.5">
        <h1 className="m-0 text-balance text-[40px] font-extrabold leading-[42px] tracking-[-0.02em]">this is your taste so far.</h1>
        <p className="m-0 text-[15px] leading-[22px] text-muted">From your 10 swipes. It keeps moving with every swipe after this one.</p>
      </div>
      <TasteTop taste={state.taste} />
      <div className="mt-auto">
        <Button variant="primary" block onClick={() => { dispatch({ type: 'go', screen: 'app' }); navigate('/'); }}>
          start swiping
        </Button>
      </div>
    </div>
  );
}
