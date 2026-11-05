/** The lowercase "top spot" wordmark in Outfit 500. No symbol. */
export function Logo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <span className={['ts-logo', className].filter(Boolean).join(' ')} role="img" aria-label="top spot" style={{ fontSize: size }}>
      top spot
    </span>
  );
}
