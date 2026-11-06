import type { ReactNode } from 'react';

/** A scrolling page above the tab bar (top, saved, you, add-a-spot details). */
export function Page({ children }: { children: ReactNode }) {
  return <div className="scroll absolute inset-0 bg-bg">{children}</div>;
}
