import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Flag, Star } from '@phosphor-icons/react';
import type { SwipeAction } from '../data/types';
import { Bar } from '../components/Bar';
import { Button } from '../components/Button';
import { Photo } from '../components/Photo';
import { deckControl } from '../components/SwipeDeck';
import { sheetMotion } from '../components/motion';
import { useDialog } from '../components/useDialog';
import { matchOf, whyPicked } from '../lib/recommender';
import { SIZES_FULL } from '../lib/photo';
import { ratingOf } from '../lib/leaderboard';
import { SEASON_NOTE } from '../lib/season';
import { useApp } from '../state/AppState';
import { place } from '../state/derived';
import { findSpot, todayLabel } from '../state/store';

const STAR_WORD = ['', 'not worth it', 'okay', 'good', 'great', 'unmissable'];

/** Spot details: where the match % and "why we picked this" are shown. */
export function SpotDetail({ id }: { id: string }) {
  const { state, dispatch } = useApp();
  const { pathname } = useLocation();
  const [verify, setVerify] = useState<'checking' | 'done' | null>(null);
  const [hover, setHover] = useState(0);
  const timer = useRef<number>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const dialog = useDialog<HTMLDivElement>(() => dispatch({ type: 'openDetail', id: null }));

  const raw = findSpot(state, id);
  if (!raw) return null;
  const { spot: s, kmLabel } = place(raw, state.city);
  const matchPct = Math.round(matchOf(state.taste, s.vibe) * 100);
  const mine = state.ratings[s.id];
  const rt = ratingOf(s, mine);
  const inMust = state.must.includes(s.id);
  const inLiked = state.liked.includes(s.id);
  const inBeen = state.been.includes(s.id);
  const close = () => dispatch({ type: 'openDetail', id: null });

  // On the card you are looking at, the button swipes it away with the same animation.
  const act = (a: SwipeAction) => {
    const deck = deckControl.current;
    if (pathname === '/' && deck && deck.topId === s.id) {
      close();
      window.setTimeout(() => deck.fly(a), 60);
    } else {
      dispatch({ type: 'swipe', action: a, id: s.id });
    }
  };

  const stamp = () => {
    setVerify('checking');
    timer.current = window.setTimeout(() => {
      dispatch({ type: 'stamp', id: s.id, at: todayLabel() });
      setVerify('done');
    }, 1300);
  };

  const stateLabel = inBeen ? 'You have been here. It is in your passport.' : inMust ? 'On your must-visit list.' : 'In your liked list.';

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Spot details"
      tabIndex={-1}
      className="scroll absolute inset-0 z-30 bg-bg outline-none"
      {...sheetMotion}
    >
      {/* Shorter on short phones, so the distance and name stay in the first view. */}
      <div className="relative h-[clamp(300px,46dvh,380px)]" data-theme="dark">
        <Photo spot={s} sizes={SIZES_FULL} priority="high" credit="bottom" />
        <button
          type="button"
          aria-label="Back"
          onClick={close}
          className="ts-press ts-press-sm absolute left-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-ink-black text-on-photo"
        >
          <ArrowLeft size={20} weight="bold" aria-hidden />
        </button>
      </div>
      <div className="flex flex-col gap-6 px-5 pb-10 pt-6">
        <div className="flex flex-col">
          <span className="text-[48px] font-extrabold leading-[46px] tracking-[-0.03em] tabular-nums">{kmLabel}</span>
          <span className="mt-1 text-sm text-muted">{s.unit}</span>
          <h2 className="mb-0 mt-4 text-[26px] font-extrabold leading-[30px] tracking-[-0.01em]">{s.name}</h2>
          <span className="mt-0.5 text-[15px] text-muted">{s.latin}</span>
        </div>

        <div className="grid grid-cols-2 border-y border-line">
          <div className="flex flex-col gap-0.5 border-r border-line py-4 pl-0 pr-4">
            {rt.n > 0 ? (
              <>
                <span className="inline-flex items-center gap-1.5 text-2xl font-extrabold leading-7 tabular-nums">
                  <Star size={20} weight="fill" color="var(--golden)" aria-hidden />
                  {rt.avgLabel}
                </span>
                <span className="text-[13px] tabular-nums text-muted">{rt.countLabel}, on site</span>
              </>
            ) : (
              <>
                <span className="text-[15px] font-bold leading-5">no ratings yet</span>
                <span className="text-[13px] text-muted">Be there to rate it first.</span>
              </>
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-0.5 py-4 pl-4 pr-0">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted">
              <Flag size={14} weight="fill" color="var(--accent-ink)" aria-hidden />
              first explorer
            </span>
            <span className="truncate text-base font-extrabold leading-[22px]">{s.mine ? 'you' : s.explorer.handle}</span>
            <span className="text-[13px] text-muted">{s.mine ? 'you added it today' : 'added ' + s.explorer.when}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-card bg-accent-tint p-5 text-accent-deep">
          <strong className="text-[36px] font-extrabold leading-9 tabular-nums">{matchPct}% match</strong>
          <Bar pct={matchPct} className="h-2 bg-bg" delay={200} />
          <span className="text-[15px] leading-[21px]">{whyPicked(state.taste, s.vibe)}</span>
        </div>

        <div className="flex flex-col gap-2">
          <p className="m-0 text-pretty text-base leading-6">{s.desc}</p>
          <p className="m-0 text-[15px] leading-[22px] text-muted">{SEASON_NOTE[s.cat]}</p>
        </div>

        {verify === 'checking' && (
          <div role="status" className="ts-searching rounded-card bg-sunk p-4 text-[15px] font-semibold">
            checking that you're at this spot…
          </div>
        )}
        {verify === 'done' && (
          <div role="status" className="flex items-center gap-3 rounded-card bg-golden p-4 text-on-golden">
            <Check size={28} weight="bold" className="flex-none" aria-hidden />
            <span className="text-[15px] font-bold leading-5">Stamped in your passport. Spots like this one now rank higher for you.</span>
          </div>
        )}

        {inBeen && !mine && verify !== 'checking' && (
          <div role="group" aria-label="Rate this spot" className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
            <strong className="text-[17px] font-extrabold">you're here. how is it?</strong>
            <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={'Rate ' + n + (n === 1 ? ' star' : ' stars')}
                  onClick={() => { dispatch({ type: 'rate', id: s.id, stars: n }); setHover(0); }}
                  onMouseEnter={() => setHover(n)}
                  onPointerDown={() => setHover(n)}
                  onFocus={() => setHover(n)}
                  className="ts-star grid h-[52px] w-[52px] cursor-pointer place-items-center border-0 bg-transparent p-0 text-golden"
                >
                  <Star size={36} weight={n <= hover ? 'fill' : 'bold'} aria-hidden />
                </button>
              ))}
            </div>
            <span className="min-h-5 text-sm font-bold">{STAR_WORD[hover]}</span>
            <span className="text-[13px] leading-[18px] text-muted">Stars only, no text. You can rate a spot once, and only while you're standing at it.</span>
          </div>
        )}
        {mine && (
          <div className="flex items-center gap-2.5 text-[15px] font-bold">
            <span className="inline-flex gap-0.5 text-golden">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={18} weight="fill" style={{ opacity: n <= mine ? 1 : 0.25 }} aria-hidden />
              ))}
            </span>
            <span>{'you rated it ' + mine + (mine === 1 ? ' star' : ' stars') + ' on site'}</span>
          </div>
        )}

        {(inMust || inLiked || inBeen) && !verify && <span className="text-sm font-bold text-accent-ink">{stateLabel}</span>}

        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="secondary" block onClick={() => act('like')}>like it</Button>
          <Button variant="primary" block onClick={() => act('must')}>add to must-visit</Button>
        </div>
        {(inMust || inLiked) && !inBeen && !verify && (
          <Button variant="secondary" block onClick={stamp}>i'm here, stamp it</Button>
        )}
        <a href={'https://www.google.com/maps/search/?api=1&query=' + s.lat + ',' + s.lng} target="_blank" rel="noopener" className="text-[15px] font-bold">
          open in google maps
        </a>
        <span className="text-xs leading-4 text-muted">
          Prototype: location checks are simulated. Ratings and first explorers are sample data, except the ones you add.
        </span>
      </div>
    </motion.div>
  );
}
