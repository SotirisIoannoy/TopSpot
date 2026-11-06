import type { ReactNode } from 'react';

/** Toggle chip. Selected chips are filled with the primary colour. */
export function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="ts-chip" aria-pressed={selected ? 'true' : 'false'} onClick={onClick}>
      {children}
    </button>
  );
}

export function Chips({ children }: { children: ReactNode }) {
  return <div className="ts-chips">{children}</div>;
}
