import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  fullWidth?: boolean;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
  ariaLabel?: string;
};

type ButtonAsAnchor = BaseProps & {
  href: string;
  to?: undefined;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D4FF3F] text-[#0D0D0D] hover:bg-[#e1ff73] active:bg-[#c5f229] border border-[#D4FF3F]',
  secondary:
    'bg-[#181818] text-[#F5F5F5] border border-[#333333] hover:border-[#D4FF3F] hover:text-[#D4FF3F]',
  dark:
    'bg-[#0D0D0D] text-[#F5F5F5] border border-[#0D0D0D] hover:bg-[#1E1E1E]',
  ghost:
    'bg-transparent text-[#A3A3A3] hover:text-[#F5F5F5] border border-transparent',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    className = '',
    children,
    fullWidth = false,
  } = props;

  const baseClasses = `group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-[4px] px-7 text-sm font-bold uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
    fullWidth ? 'w-full' : ''
  } ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={baseClasses}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, fullWidth: _fw, className: _c, children: _ch, ...rest } =
    props;

  return (
    <button type="button" className={baseClasses} {...rest}>
      {children}
    </button>
  );
}
