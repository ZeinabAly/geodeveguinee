import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '@/i18n/routing';

type ButtonVariant = 'primary' | 'outline' | 'light' | 'inverse' | 'dark';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-brand-600)] text-white hover:bg-[var(--color-brand-700)] focus-visible:outline-[var(--color-brand-600)]',
  outline:
    'border border-[var(--color-brand-600)] bg-transparent text-[var(--color-brand-600)] hover:bg-[var(--color-brand-600)]/10 focus-visible:outline-[var(--color-brand-600)]',
  light: 'bg-white text-[#0b2340] hover:bg-[#ddedfa] focus-visible:outline-white',
  inverse:
    'border border-white bg-transparent text-white hover:bg-white/10 focus-visible:outline-white',
  dark: 'bg-[#203562] text-white hover:bg-[#2a457e] focus-visible:outline-[#203562]',
};

const baseClasses =
  'inline-flex h-[50px] cursor-pointer items-center justify-center gap-2 rounded-sm px-6 text-[13px] font-semibold leading-[17px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function LinkButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: LinkButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  // Les routes internes passent par le Link localisé pour conserver la langue active.
  if (props.href?.startsWith('/')) {
    return (
      <Link {...props} href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a className={classes} {...props}>
      {children}
    </a>
  );
}
