import { ArrowCounterClockwise, Heart, Star, X } from '@phosphor-icons/react';
import type { SwipeAction } from '../data/types';

type Kind = SwipeAction | 'undo';

const LABEL: Record<Kind, string> = { nope: 'Nope', like: 'Like', must: 'Must visit', undo: 'Undo last swipe' };

/** One round swipe button: like (blue, biggest), must (yellow), nope (black) or undo. */
export function SwipeActionButton({ action, onClick, disabled }: { action: Kind; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" aria-label={LABEL[action]} className={'ts-act ts-act-' + action} onClick={onClick} disabled={disabled}>
      {action === 'like' && <Heart size={28} weight="fill" aria-hidden />}
      {action === 'must' && <Star size={22} weight="fill" aria-hidden />}
      {action === 'nope' && <X size={22} weight="bold" aria-hidden />}
      {action === 'undo' && <ArrowCounterClockwise size={22} weight="bold" aria-hidden />}
    </button>
  );
}

interface RailProps {
  onSwipe: (a: SwipeAction) => void;
  /** Leave out during calibration, where there is no undo. */
  onUndo?: () => void;
  undoDisabled?: boolean;
}

/** The swipe buttons in a column on the right edge: undo, nope, must, like. */
export function SwipeRail({ onSwipe, onUndo, undoDisabled }: RailProps) {
  return (
    <div className="absolute bottom-6 right-4 flex flex-col items-center gap-3">
      {/* 16px under undo (4 more than between the verdicts): undo is not a verdict. */}
      {onUndo && (
        <div className="mb-1 flex">
          <SwipeActionButton action="undo" onClick={onUndo} disabled={undoDisabled} />
        </div>
      )}
      <SwipeActionButton action="nope" onClick={() => onSwipe('nope')} />
      <SwipeActionButton action="must" onClick={() => onSwipe('must')} />
      <SwipeActionButton action="like" onClick={() => onSwipe('like')} />
    </div>
  );
}
