import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  animate, motion, useMotionValue, useReducedMotion, useTransform,
  type AnimationPlaybackControls, type MotionValue,
} from 'framer-motion';
import type { Spot, SwipeAction } from '../data/types';
import { Photo } from './Photo';
import { SIZES_FULL } from '../lib/photo';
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
/**
 * A button swipe starts from rest, so it eases in and out. A released drag is already moving:
 * it eases out, starting at about the finger's speed, so there is no seam where the finger let go.
 */
const FLY_EASE = { button: [0.4, 0, 0.6, 1], gesture: [0.2, 0.7, 0.4, 1] } as const;
/** Rotation while dragging, in degrees (design system: up to 12); the fly-out ends at 18. */
const MAX_TILT = 12;
const EXIT_TILT = 18;
/** Release below the threshold: a spring that keeps the finger's velocity (design system: ~300 / ~25). */
const SPRING = { type: 'spring', stiffness: 300, damping: 25 } as const;
/** A quick flick counts even when it travels less than the threshold. */
const FLICK_VELOCITY = 500; // px/s
const FLICK_MIN = 30; // px, so a twitch is not a swipe
/** Where each swipe leaves the screen, and where an undone card comes back from. */
const EXIT = { like: { x: 520, y: 80 }, nope: { x: -520, y: 80 }, must: { x: 0, y: -900 } } as const;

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
  /** The swipe that undo will reverse, so the card can fly back in from where it left. */
  lastSwipe?: { id: string; action: SwipeAction } | null;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

type Sample = { t: number; x: number; y: number };

/**
 * Speed of the finger at release in px/s, over the last 100 ms of samples (press point and
 * release point included). If the finger stopped before lifting, the speed is near 0: a
 * pause means the user is deciding.
 */
function releaseVelocity(list: Sample[]): { x: number; y: number } {
  const last = list[list.length - 1];
  const first = list.find((p) => last.t - p.t <= 100) ?? last;
  const dt = (last.t - first.t) / 1000;
  if (dt < 0.008) return { x: 0, y: 0 };
  return { x: (last.x - first.x) / dt, y: (last.y - first.y) / dt };
}

export function SwipeDeck({ top, next, onSwipe, onTap, onUndo, undoDisabled, lastSwipe }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(1);
  const radius = useMotionValue(0);
  const reduced = useReducedMotion();
  // Rotation follows the finger up to 12 degrees; `tilt` adds the rest during a fly-out.
  // Reduced motion: the card slides off without rotating.
  const tilt = useMotionValue(0);
  const rotate = useTransform([x, tilt], ([v, t]: number[]) => (reduced ? 0 : Math.max(-MAX_TILT, Math.min(MAX_TILT, v / 16)) + t));
  const prog = useTransform([x, y], ([a, b]: number[]) => Math.min(1, (Math.abs(a) + Math.abs(b)) / 160));
  const nextScale = useTransform(prog, (p) => 0.92 + 0.08 * p);
  const nextDim = useTransform(prog, (p) => 0.45 * (1 - p));
  const [phase, setPhase] = useState<'idle' | 'drag' | 'fly'>('idle');
  const [locked, setLocked] = useState(false);
  const busy = useRef(false);
  const dragged = useRef(false);
  const timers = useRef<number[]>([]);
  const running = useRef<AnimationPlaybackControls[]>([]);
  const returning = useRef<{ id: string; action: SwipeAction } | null>(null);
  const [undoTick, setUndoTick] = useState(0);
  /** Drag samples from the last 100 ms, for the release velocity. */
  const samples = useRef<Sample[]>([]);
  const stopAll = () => { running.current.forEach((c) => c.stop()); running.current = []; };

  useEffect(() => () => { timers.current.forEach(clearTimeout); running.current.forEach((c) => c.stop()); }, []);

  // The next card takes the top position at rest. Runs before paint, so the old card is
  // never seen jumping back.
  const topId = top?.spot.id;
  useLayoutEffect(() => {
    running.current.forEach((c) => c.stop());
    running.current = [];
    const back = returning.current;
    returning.current = null;
    if (back && back.id === topId) {
      // Undo: the card comes back from the side it left, then settles on the spring.
      const from = EXIT[back.action];
      x.set(from.x);
      y.set(from.y);
      tilt.set(0);
      opacity.set(0);
      radius.set(24);
      setPhase('fly');
      const anims = [animate(x, 0, SPRING), animate(y, 0, SPRING), animate(opacity, 1, { duration: 0.2, ease: [0.23, 1, 0.32, 1] })];
      running.current = anims;
      // The spring is interruptible, so the lock only covers the first moment of the return.
      timers.current.push(window.setTimeout(() => { busy.current = false; setLocked(false); }, 200));
      Promise.all(anims).then(() => {
        if (running.current !== anims) return;
        running.current = [];
        setPhase('idle');
        animate(radius, 0, { duration: 0.15, ease: 'easeOut' });
      });
      return;
    }
    if (back) {
      // Undo restored a spot that is not the top card: nothing flies back in.
      busy.current = false;
      setLocked(false);
    }
    x.set(0);
    y.set(0);
    tilt.set(0);
    opacity.set(1);
    radius.set(0);
  }, [topId, x, y, tilt, opacity, radius]);

  const undo = () => {
    if (busy.current || !onUndo) return;
    if (lastSwipe) {
      returning.current = lastSwipe;
      busy.current = true;
      setLocked(true);
      setUndoTick((n) => n + 1);
    }
    onUndo();
  };

  // The undone spot was not the top card (it was swiped from its details): nothing flies
  // back, so release the lock the layout effect would have released.
  useEffect(() => {
    if (!undoTick || !returning.current) return;
    returning.current = null;
    busy.current = false;
    setLocked(false);
  }, [undoTick]);

  const fly = useCallback(
    (action: SwipeAction, source: 'button' | 'gesture' = 'button') => {
      if (!top || busy.current) return;
      busy.current = true;
      setLocked(true);
      setPhase('fly');
      const dx = x.get();
      const dy = y.get();
      const target = action === 'must' ? { x: dx * 0.5, y: EXIT.must.y } : { x: EXIT[action].x, y: dy + EXIT[action].y };
      stopAll();
      animate(radius, 24, { duration: 0.15, ease: 'easeOut' });
      const curve = { duration: FLY_MS / 1000, ease: FLY_EASE[source] };
      // Like and nope turn on towards 18 degrees; must keeps the tilt it had.
      const side = Math.sign(target.x);
      const anims = [
        animate(x, target.x, curve),
        animate(y, target.y, curve),
        // Solid until it is mostly gone, so a half-transparent photo never ghosts over the next one.
        animate(opacity, [1, 1, 0], { duration: FLY_MS / 1000, times: [0, 0.5, 1], ease: 'linear' }),
      ];
      const dragTilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, dx / 16));
      if (action !== 'must' && side !== 0) anims.push(animate(tilt, side * EXIT_TILT - dragTilt, curve));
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
    [top, x, y, tilt, opacity, radius, onSwipe],
  );

  useEffect(() => {
    deckControl.current = topId ? { topId, fly } : null;
    return () => { deckControl.current = null; };
  }, [topId, fly]);

  const onDragEnd = () => {
    const dx = x.get();
    const dy = y.get();
    samples.current.push({ t: performance.now(), x: dx, y: dy });
    const { x: vx, y: vy } = releaseVelocity(samples.current);
    const sideways = Math.abs(vx) >= Math.abs(vy);
    if (dx > THRESHOLD || (sideways && vx > FLICK_VELOCITY && dx > FLICK_MIN)) fly('like', 'gesture');
    else if (dx < -THRESHOLD || (sideways && vx < -FLICK_VELOCITY && dx < -FLICK_MIN)) fly('nope', 'gesture');
    else if (Math.abs(dx) < 130 && (dy < -THRESHOLD || (!sideways && vy < -FLICK_VELOCITY && dy < -FLICK_MIN))) fly('must', 'gesture');
    else {
      setPhase('idle');
      stopAll();
      running.current = [
        animate(x, 0, { ...SPRING, velocity: vx }),
        animate(y, 0, { ...SPRING, velocity: vy }),
        animate(radius, 0, { duration: 0.2, ease: 'easeOut' }),
      ];
    }
  };

  const lifted = phase !== 'idle';

  // The next card and the top card are the same kind of element keyed by spot id, with the
  // photo as the first child. When a swipe promotes the next card, React keeps that element
  // and its <img>, so the photo that was already on screen stays put: no remount, no fade.
  return (
    <>
      {next && (
        <motion.div key={next.spot.id} className="absolute inset-0 overflow-hidden rounded-card" style={{ scale: nextScale }}>
          <Photo spot={next.spot} sizes={SIZES_FULL} priority="eager" />
          <motion.div className="absolute inset-0 bg-ink-black" style={{ opacity: nextDim }} />
        </motion.div>
      )}
      {top && (
        <motion.div
          key={top.spot.id}
          drag={!locked}
          dragMomentum={false}
          onPointerDown={() => {
            dragged.current = false;
            samples.current = [{ t: performance.now(), x: 0, y: 0 }];
          }}
          onDrag={(_, info) => {
            const t = performance.now();
            const list = samples.current;
            list.push({ t, x: info.offset.x, y: info.offset.y });
            while (list.length > 2 && t - list[0].t > 100) list.shift();
          }}
          onDragStart={() => {
            dragged.current = true;
            if (busy.current) return;
            setPhase('drag');
            animate(radius, 24, { duration: 0.15, ease: 'easeOut' });
          }}
          onDragEnd={onDragEnd}
          onTap={() => { if (!busy.current && !dragged.current && onTap) onTap(top.spot.id); }}
          className={'absolute inset-0 touch-none select-none overflow-hidden ' + (phase === 'drag' ? 'cursor-grabbing' : 'cursor-grab')}
          style={{ x, y, rotate, opacity, scale: 1, borderRadius: radius, boxShadow: lifted ? 'var(--shadow-card)' : 'none' }}
        >
          <Photo spot={top.spot} sizes={SIZES_FULL} priority="high" />
          <TopCardFace card={top} x={x} y={y} />
        </motion.div>
      )}
      {top && <SwipeRail onSwipe={(a) => fly(a)} onUndo={onUndo ? undo : undefined} undoDisabled={undoDisabled} />}
    </>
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
      <div className="ts-scrim-card-top pointer-events-none absolute inset-x-0 top-0 h-[140px]" />
      <div className="ts-scrim-card-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[62%]" />
      <div className="ts-on-photo pointer-events-none absolute bottom-7 left-5 right-[100px] flex flex-col text-on-photo">
        <span className="text-[56px] font-extrabold leading-[52px] tracking-[-0.03em] tabular-nums">{card.kmLabel}</span>
        <span className="mt-1 text-[13px] font-medium leading-[18px] text-on-photo-muted">{s.unit}</span>
        <h2 className="mt-4 text-[22px] font-extrabold leading-[26px] tracking-[-0.01em]">{s.name}</h2>
        <span className="mt-0.5 text-[14px] leading-5 text-on-photo-muted">{s.latin}</span>
      </div>
      <motion.div
        className={stampBase + ' left-5 top-[132px] border-[3px] border-accent bg-accent text-white'}
        style={{ opacity: likeOp, rotate: -10 }}
      >
        LIKE
      </motion.div>
      <motion.div
        className={stampBase + ' right-5 top-[132px] border-[3px] border-white bg-ink-black text-white'}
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
