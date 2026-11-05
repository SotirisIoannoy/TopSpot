import { Button } from './Button';
import { useDialog } from './useDialog';

/**
 * First visit to Saved: spotlights the list/map toggle (top right) with a short tip.
 * Fades in after the page has landed, so the spotlight sits on the real control.
 */
export function CoachMark({ onDone, onTry }: { onDone: () => void; onTry: () => void }) {
  const ref = useDialog<HTMLDivElement>(onDone);
  return (
    <div ref={ref} tabIndex={-1} className="ts-coach absolute inset-0 z-40 outline-none" role="dialog" aria-modal="true" aria-label="Tip: map view">
      <button
        type="button"
        aria-label="Try the map view"
        onClick={onTry}
        className="absolute right-[14px] top-[18px] h-14 w-[108px] cursor-pointer rounded-full border-2 border-solid border-white bg-transparent p-0"
        style={{ boxShadow: '0 0 0 2000px rgba(0, 0, 0, 0.78)' }}
      />
      <div className="absolute right-4 top-[90px] flex w-[264px] flex-col gap-3 rounded-card bg-surface p-[18px] text-ink">
        <span aria-hidden className="absolute -top-2 right-11 h-4 w-4 rotate-45 bg-surface" />
        <strong className="text-xl font-extrabold leading-6">your spots, on a map</strong>
        <span className="text-[15px] leading-[21px] text-muted">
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
