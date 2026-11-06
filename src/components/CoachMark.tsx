import { useLayoutEffect, useState } from 'react';
import { Button } from './Button';
import { useDialog } from './useDialog';

/** Ring around the spotlit control, 3px clear of it on every side. */
const PAD = 3;
/** Where the list/map toggle sits on a 390-wide screen, for the first frame before it is measured. */
const FALLBACK = { top: 17, right: 17, width: 102, height: 56 };

/**
 * First visit to Saved: spotlights the list/map toggle (top right) with a short tip.
 * The ring is measured from the real control (`data-coach-target`), so it always sits on it.
 * Fades in after the page has landed (320 ms), and is measured again then.
 */
export function CoachMark({ onDone, onTry }: { onDone: () => void; onTry: () => void }) {
  const ref = useDialog<HTMLDivElement>(onDone);
  const [ring, setRing] = useState(FALLBACK);

  useLayoutEffect(() => {
    const measure = () => {
      const box = ref.current?.getBoundingClientRect();
      const target = document.querySelector('[data-coach-target]')?.getBoundingClientRect();
      if (!box || !target) return;
      setRing({
        top: Math.round(target.top - box.top - PAD),
        right: Math.round(box.right - target.right - PAD),
        width: Math.round(target.width + PAD * 2),
        height: Math.round(target.height + PAD * 2),
      });
    };
    measure();
    // The page rises 14px as it enters; measure again once it has landed.
    const t = window.setTimeout(measure, 300);
    window.addEventListener('resize', measure);
    return () => { clearTimeout(t); window.removeEventListener('resize', measure); };
  }, [ref]);

  return (
    <div ref={ref} tabIndex={-1} className="ts-coach absolute inset-0 z-40 outline-none" role="dialog" aria-modal="true" aria-label="Tip: map view">
      <button
        type="button"
        aria-label="Try the map view"
        onClick={onTry}
        className="absolute cursor-pointer rounded-full border-2 border-solid border-white bg-transparent p-0"
        style={{ ...ring, boxShadow: '0 0 0 2000px rgba(0, 0, 0, 0.78)' }}
      />
      <div
        className="absolute right-4 flex w-[264px] flex-col gap-3 rounded-card bg-surface p-5 text-ink"
        style={{ top: ring.top + ring.height + 16 }}
      >
        {/* The pointer sits under the middle of the ring. */}
        <span aria-hidden className="absolute -top-2 h-4 w-4 rotate-45 bg-surface" style={{ right: Math.max(16, ring.right + ring.width / 2 - 16 - 8) }} />
        <strong className="text-xl font-extrabold leading-6">your spots, on a map</strong>
        <span className="text-pretty text-[15px] leading-[21px] text-muted">
          Switch here between the list and a map of Greece with every spot you liked, saved or stood at.
        </span>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={onDone}>got it</Button>
          <Button variant="primary" size="sm" onClick={onTry}>show the map</Button>
        </div>
      </div>
    </div>
  );
}
