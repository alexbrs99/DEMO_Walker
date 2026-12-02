import type { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function SectionLabel({
  children,
  accent = true,
  className = '',
}: SectionLabelProps) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
        accent ? 'text-[#D4FF3F]' : 'text-[#A3A3A3]'
      } ${className}`}
    >
      {children}
    </p>
  );
}
