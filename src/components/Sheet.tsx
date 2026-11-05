import type { ReactNode } from 'react';
import { X } from '@phosphor-icons/react';

/** Bottom sheet over a dimmed backdrop. The panel slides up, tapping outside closes it. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const close = 'Close ' + title;
  return (
    <div className="ts-fade absolute inset-0 z-20">
      <button type="button" aria-label={close} onClick={onClose} className="absolute inset-0 cursor-pointer border-0 bg-black p-0 opacity-60" />
      <div
        role="dialog"
        aria-label={title.charAt(0).toUpperCase() + title.slice(1)}
        className="ts-rise absolute inset-x-0 bottom-0 flex flex-col gap-[22px] rounded-t-card bg-surface px-5 pb-7 pt-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="m-0 text-2xl font-extrabold leading-7">{title}</h2>
          <button type="button" aria-label={close} onClick={onClose} className="grid h-11 w-11 cursor-pointer place-items-center border-0 bg-transparent text-ink">
            <X size={20} weight="bold" aria-hidden />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
