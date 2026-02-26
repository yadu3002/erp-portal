import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'warn';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'rounded-lg font-semibold cursor-pointer inline-flex items-center gap-1.5 transition-all border-none';
  
  const variantStyles = {
    primary: 'bg-[#14b8a6] text-black hover:bg-[#0d9488] w-full justify-center',
    secondary: 'bg-[#f1f5f9] border border-[#e2e8f0] text-[#0f172a] hover:border-[#14b8a6]',
    danger: 'bg-[#ef4444] text-white',
    warn: 'bg-[#f59e0b] text-black',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-[13px]',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
