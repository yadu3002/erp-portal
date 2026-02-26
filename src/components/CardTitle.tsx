import { ReactNode } from 'react';

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export default function CardTitle({ children, className = '' }: CardTitleProps) {
  return (
    <div className={`text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-3.5 ${className}`}>
      {children}
    </div>
  );
}
