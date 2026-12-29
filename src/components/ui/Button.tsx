import React from 'react';
import { Link } from '../RouterLink';

export type ButtonVariant = 'primary' | 'navy' | 'secondary' | 'outlineInverse' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#14452F] text-white hover:bg-[#0B291B] border border-transparent',
  navy:
    'bg-[#0F2238] text-white hover:bg-[#17324F] border border-transparent',
  secondary:
    'bg-white text-[#0F2238] border border-[#C8D3CD] hover:border-[#0F2238] hover:bg-[#F7F9F8]',
  outlineInverse:
    'bg-transparent text-white border border-white/40 hover:bg-white/10 hover:border-white',
  ghost:
    'bg-transparent text-[#0F2238] hover:bg-[#EFF3F1] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs min-h-[38px]',
  md: 'px-5 py-2.5 text-sm min-h-[42px]',
  lg: 'px-6 py-3 text-sm min-h-[46px]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 font-medium rounded-sm whitespace-nowrap shrink-0 motion-surface cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    />
  );
}

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
