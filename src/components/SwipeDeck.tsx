import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls, type MotionValue } from 'framer-motion';
import type { Spot, SwipeAction } from '../data/types';
import { Scene } from './Scene';
import { SwipeRail } from './SwipeRail';

// Full-screen swipe deck, ported from fly() and the pointer handlers in Main.dc.html.
// One swipe at a time: the card flies out in 420 ms with rotation and fade while the next
// card scales up from 0.92. A lock blocks any new swipe until the next card has settled
// (140 ms later). Released below the threshold, the card springs back.

export interface DeckCard {
  spot: Spot;
  kmLabel: string;
}

const THRESHOLD = 110;
const FLY_MS = 420;
const SETTLE_MS = 140;
const FLY = { duration: FLY_MS / 1000, ease: [0.4, 0, 0.6, 1] as const };
const SPRING_BACK = { duration: 0.36, ease: [0.34, 1.56, 0.64, 1] as const };

/** Lets the details screen swipe the top card ("like it" on the card you are looking at). */
export const deckControl: { current: { topId: string; fly: (a: SwipeAction) => void } | null } = { current: null };

interface Props {
  top: DeckCard | null;
  next: DeckCard | null;
  onSwipe: (action: SwipeAction, id: string) => void;
  /** Tap on the card (without dragging). */
  onTap?: (id: string) => void;
  /** Only on Discover; calibration has no undo. */
  onUndo?: () => void;
  undoDisabled?: boolean;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function SwipeDeck({ top, next, onSwipe, onTap, onUndo, undoDisabled }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(1);
  const rotate = useTransform(x, (v) => v / 16);
  const prog = useTransform([x, y], ([a, b]: number[]) => Math.min(1, (Math.abs(a) + Math.abs(b)) / 160));
  const [phase, setPhase] = useState<'idle' | 'drag' | 'fly'>('idle');
  const [locked, setLocked] = useState(false);
  const busy = useRef(false);
  const dragged = useRef(false);
  const timers = useRef<number[]>([]);
  const running = useRef<AnimationPlaybackControls[]>([]);
  const stopAll = () => { running.current.forEach((c) => c.stop()); running.current = []; };

  useEffect(() => () => { timers.current.forEach(clearTimeout); running.current.forEach((c) => c.stop()); }, []);

  // The next card takes the top position at rest. Runs before paint, so the old card is
  // never seen jumping back.
  const topId = top?.spot.id;
  useLayoutEffect(() => {
    running.current.forEach((c) => c.stop());
    running.current = [];
    x.set(0);
    y.set(0);
    opacity.set(1);
  }, [topId, x, y, opacity]);

  const fly = useCallback(
    (action: SwipeAction) => {
      if (!top || busy.current) return;
      busy.current = true;
      setLocked(true);
      setPhase('fly');
      const dx = x.get();
      const dy = y.get();
      const target = action === 'like' ? { x: 520, y: dy + 80 } : action === 'nope' ? { x: -520, y: dy + 80 } : { x: dx * 0.5, y: -900 };
      stopAll();
      const anims = [
        animate(x, target.x, FLY),
        animate(y, target.y, FLY),
        animate(opacity, 0, { duration: FLY_MS / 1000, ease: 'easeIn' }),
      ];
      running.current = anims;
      const id = top.spot.id;
      // Commit only once the card is fully off screen, so no late frame can move the next card.
      Promise.all(anims).then(() => {
        running.current = [];
        setPhase('idle');
        onSwipe(action, id);
        timers.current.push(
          window.setTimeout(() => {
            busy.current = false;
            setLocked(false);
          }, SETTLE_MS),
        );
      });
    },
    [top, x, y, opacity, onSwipe],
  );

  useEffect(() => {
    deckControl.current = topId ? { topId, fly } : null;
    return () => { deckControl.current = null; };
  }, [topId, fly]);

  const onDragEnd = () => {
    const dx = x.get();
    const dy = y.get();
    if (dx > THRESHOLD) fly('like');
    else if (dx < -THRESHOLD) fly('nope');
    else if (dy < -THRESHOLD && Math.abs(dx) < 130) fly('must');
    else {
      setPhase('idle');
      stopAll();
      running.current = [animate(x, 0, SPRING_BACK), animate(y, 0, SPRING_BACK)];
    }
  };

  const lifted = phase !== 'idle';

  return (
    <>
      {next && <NextCard key={next.spot.id + '-next'} card={next} prog={prog} />}
      {top && (
        <motion.div
          key={top.spot.id}
          drag={!locked}
          dragMomentum={false}
          onPointerDown={() => { dragged.current = false; }}
          onDragStart={() => { dragged.current = true; if (!busy.current) setPhase('drag'); }}
          onDragEnd={onDragEnd}
          onTap={() => { if (!busy.current && !dragged.current && onTap) onTap(top.spot.id); }}
          className="absolute inset-0 cursor-grab touch-none select-none overflow-hidden"
          style={{
            x, y, rotate, opacity,
            borderRadius: lifted ? 'var(--radius-card)' : '0px',
            boxShadow: lifted ? 'var(--shadow-card)' : 'none',
          }}
        >
          <TopCardFace card={top} x={x} y={y} />
        </motion.div>
      )}
      {top && <SwipeRail onSwipe={fly} onUndo={onUndo} undoDisabled={undoDisabled} />}
    </>
  );
}

function NextCard({ card, prog }: { card: DeckCard; prog: MotionValue<number> }) {
  const scale = useTransform(prog, (p) => 0.92 + 0.08 * p);
  const dim = useTransform(prog, (p) => 0.45 * (1 - p));
  return (
    <motion.div className="absolute inset-0 overflow-hidden rounded-card" style={{ scale }}>
      <Scene spot={card.spot} />
      <motion.div className="absolute inset-0 bg-[#0a0a0a]" style={{ opacity: dim }} />
    </motion.div>
  );
}

const stampBase = 'pointer-events-none absolute rounded-[10px] px-3 py-1 text-[26px] font-extrabold leading-[30px] tracking-[0.06em]';

function TopCardFace({ card, x, y }: { card: DeckCard; x: MotionValue<number>; y: MotionValue<number> }) {
  const likeOp = useTransform(x, (v) => clamp01(v / THRESHOLD));
  const nopeOp = useTransform(x, (v) => clamp01(-v / THRESHOLD));
  const mustOp = useTransform([x, y], ([a, b]: number[]) => (b < 0 && Math.abs(b) > Math.abs(a) ? clamp01(-b / THRESHOLD) : 0));
  const s = card.spot;
  return (
    <>
      <Scene spot={s} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[120px]" style={{ background: 'linear-gradient(to bottom, var(--scrim), rgba(0,0,0,0))' }} />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%]"
        style={{ background: 'linear-gradient(to top, var(--scrim) 0%, var(--scrim) 34%, rgba(0,0,0,0) 100%)' }}
      />
      <div className="pointer-events-none absolute bottom-7 left-5 right-[100px] flex flex-col text-[color:var(--on-photo)]">
        <span className="text-[56px] font-extrabold leading-[52px] tracking-[-0.03em] tabular-nums">{card.kmLabel}</span>
        <span className="mt-1 text-[13px] font-medium leading-[18px] text-[#d4d4cf]">{s.unit}</span>
        <h2 className="mt-[18px] text-[22px] font-extrabold leading-[26px] tracking-[-0.01em]">{s.name}</h2>
        <span className="mt-0.5 text-[14px] leading-5 text-[#d4d4cf]">{s.latin}</span>
      </div>
      <motion.div
        className={stampBase + ' left-5 top-[132px] border-[3px] border-accent bg-accent text-white'}
        style={{ opacity: likeOp, rotate: -10 }}
      >
        LIKE
      </motion.div>
      <motion.div
        className={stampBase + ' right-5 top-[132px] border-[3px] border-white bg-[#0a0a0a] text-white'}
        style={{ opacity: nopeOp, rotate: 10 }}
      >
        NOPE
      </motion.div>
      <motion.div
        className={stampBase + ' left-1/2 top-[34%] bg-golden px-[14px] text-on-golden'}
        style={{ opacity: mustOp, x: '-50%', y: '-50%', rotate: -4 }}
      >
        MUST
      </motion.div>
    </>
  );
}
