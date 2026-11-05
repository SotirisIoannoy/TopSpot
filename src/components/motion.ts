// Shared motion values. Sheets use the iOS drawer curve: they arrive fast and settle softly,
// and leave a little quicker than they came.
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const sheetMotion = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { duration: 0.34, ease: EASE_DRAWER } },
  exit: { y: '100%', transition: { duration: 0.24, ease: EASE_DRAWER } },
};

export const backdropMotion = (to: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: to, transition: { duration: 0.24, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
});
