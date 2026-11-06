import { useEffect, useState, type CSSProperties } from 'react';

interface Props {
  /** 0 to 100 */
  pct: number;
  /** Track classes: height and background. */
  className: string;
  fill?: string;
  trackStyle?: CSSProperties;
  /** Wait this long before the first fill, so the bar fills after the screen has landed. */
  delay?: number;
}

/**
 * A progress bar that fills from the left. It grows from empty on mount and then follows
 * the value; scaleX keeps it off the layout path.
 */
export function Bar({ pct, className, fill = 'var(--accent)', trackStyle, delay = 0 }: Props) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  const scale = shown ? Math.max(0, Math.min(100, pct)) / 100 : 0;
  return (
    <div aria-hidden className={'overflow-hidden ' + className} style={trackStyle}>
      <div
        className="ts-bar h-full w-full"
        style={{ background: fill, transform: `scaleX(${scale})`, transitionDelay: shown ? delay + 'ms' : '0ms' }}
      />
    </div>
  );
}
