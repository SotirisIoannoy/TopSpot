import type { ButtonHTMLAttributes } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  block?: boolean;
}

/** Pill button with a lowercase label that says what happens. Press squashes and springs back. */
export function Button({ variant = 'primary', size = 'md', block, className, type = 'button', ...rest }: Props) {
  const cls = ['ts-btn', 'ts-btn-' + variant, size === 'sm' && 'ts-btn-sm', block && 'ts-btn-block', className].filter(Boolean).join(' ');
  return <button type={type} className={cls} {...rest} />;
}
