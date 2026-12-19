import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'light' | 'inverse' | 'dark';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#005ebd] text-white hover:bg-[#004c99] focus-visible:outline-[#005ebd]',
  outline:
    'border border-[#005ebd] bg-transparent text-[#005ebd] hover:bg-[#005ebd]/10 focus-visible:outline-[#005ebd]',
  light:
    'bg-white text-[#0b2340] hover:bg-[#ddedfa] focus-visible:outline-white',
  inverse:
    'border border-white bg-transparent text-white hover:bg-white/10 focus-visible:outline-white',
  dark:
    'bg-[#203562] text-white hover:bg-[#2a457e] focus-visible:outline-[#203562]',
};

const baseClasses =
  'inline-flex h-[50px] cursor-pointer items-center justify-center gap-2 rounded-[6px] px-6 text-[13px] font-semibold leading-[17px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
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
  return (
    <a className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
