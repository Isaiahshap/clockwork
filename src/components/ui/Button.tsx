'use client';

import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type Variant = 'solid' | 'outline' | 'ghost' | 'red';
type Size = '2xs' | 'xs' | 'sm' | 'md' | 'lg';

type Shared = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
};

type ButtonLinkProps = Shared &
  Omit<ComponentPropsWithoutRef<typeof Link>, 'className' | 'children'> & {
    href: string;
  };

type ButtonNativeProps = Shared &
  Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'> & {
    href?: undefined;
  };

export type ButtonProps = ButtonLinkProps | ButtonNativeProps;

const base =
  'group relative inline-flex items-center justify-center font-bebas uppercase tracking-[0.22em] leading-none no-underline whitespace-nowrap cursor-pointer select-none transition-[color,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]';

const variants: Record<Variant, string> = {
  solid: 'border border-transparent bg-white text-black hover:bg-white/85',
  red: 'border border-transparent bg-red-600 text-white hover:bg-red-500',
  outline:
    'border border-white/45 bg-transparent text-white hover:border-white hover:bg-white hover:text-black',
  ghost: 'border border-transparent bg-transparent text-white/50 hover:text-white',
};

const sizes: Record<Size, string> = {
  '2xs': 'px-2.5 py-0.5 text-[10px]',
  xs: 'px-4 py-2 text-[11px]',
  sm: 'px-7 py-3 text-base',
  md: 'px-9 py-3.5 text-lg',
  lg: 'px-11 py-4 text-xl',
};

const ghostSizes: Record<Size, string> = {
  '2xs': 'px-1 py-0.5 text-[10px]',
  xs: 'px-1 py-1 text-[11px]',
  sm: 'px-1 py-2 text-base',
  md: 'px-1 py-2.5 text-lg',
  lg: 'px-1 py-3 text-xl',
};

function classes({
  variant,
  size,
  className,
}: {
  variant: Variant;
  size: Size;
  className: string;
}) {
  const sizeClass = variant === 'ghost' ? ghostSizes[size] : sizes[size];
  return [base, variants[variant], sizeClass, className].filter(Boolean).join(' ');
}

function Inner({
  children,
  arrow,
  lined,
}: {
  children: ReactNode;
  arrow: boolean;
  lined: boolean;
}) {
  return (
    <>
      <span className="relative inline-flex items-center">
        {children}
        {arrow ? (
          <span aria-hidden="true" className="ml-3 text-[0.85em] opacity-50 transition-opacity duration-500 group-hover:opacity-100">
            →
          </span>
        ) : null}
        {lined ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        ) : null}
      </span>
    </>
  );
}

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = 'outline',
    size = 'md',
    arrow = false,
    className = '',
  } = props;
  const classNames = classes({ variant, size, className });
  const lined = variant === 'ghost';

  if ('href' in props && props.href) {
    const {
      href,
      children: _c,
      variant: _v,
      size: _s,
      arrow: _a,
      className: _cl,
      ...linkRest
    } = props;
    return (
      <Link href={href} className={classNames} {...linkRest}>
        <Inner arrow={arrow} lined={lined}>
          {children}
        </Inner>
      </Link>
    );
  }

  const {
    children: _c,
    variant: _v,
    size: _s,
    arrow: _a,
    className: _cl,
    type,
    ...buttonRest
  } = props as ButtonNativeProps;

  return (
    <button type={type ?? 'button'} className={classNames} {...buttonRest}>
      <Inner arrow={arrow} lined={lined}>
        {children}
      </Inner>
    </button>
  );
}
