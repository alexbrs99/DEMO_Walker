import type { ReactNode } from 'react';

interface SectionHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
}

export function SectionHeading({
  children,
  as: Component = 'h2',
  id,
  className = '',
}: SectionHeadingProps) {
  return (
    <Component
      id={id}
      className={`font-display text-4xl font-extrabold uppercase leading-[0.96] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[52px] ${className}`}
    >
      {children}
    </Component>
  );
}
