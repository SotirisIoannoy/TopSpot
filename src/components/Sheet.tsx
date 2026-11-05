import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { X } from '@phosphor-icons/react';
import { backdropMotion, sheetMotion } from './motion';
import { useDialog } from './useDialog';

/** Bottom sheet over a dimmed backdrop. Slides up, slides back down; outside tap or Escape closes it. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useDialog<HTMLDivElement>(onClose);
  const close = 'Close ' + title;
  return (
    <div className="absolute inset-0 z-20">
      <motion.button
        type="button"
        aria-label={close}
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-pointer border-0 bg-black p-0"
        {...backdropMotion(0.6)}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title.charAt(0).toUpperCase() + title.slice(1)}
        tabIndex={-1}
        className="absolute inset-x-0 bottom-0 flex flex-col gap-[22px] rounded-t-card bg-surface px-5 pb-7 pt-6 outline-none"
        {...sheetMotion}
      >
        <div className="flex items-center justify-between">
          <h2 className="m-0 text-2xl font-extrabold leading-7">{title}</h2>
          <button type="button" aria-label={close} onClick={onClose} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-ink active:bg-sunk">
            <X size={20} weight="bold" aria-hidden />
          </button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}
