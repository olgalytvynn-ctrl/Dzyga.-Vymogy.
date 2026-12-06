import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 rounded-lg transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2] disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#A84A2E] text-[#FAF7F2] hover:bg-[#8E3C23] active:translate-y-px shadow-sm',
    secondary:
      'bg-[#2A1C16] text-[#FAF7F2] hover:bg-[#3F2B22] active:translate-y-px',
    outline:
      'bg-transparent text-[#2A1C16] border border-[#C9B9A6] hover:border-[#2A1C16] hover:bg-[#F3EDE3]',
  };

  const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
    md: 'min-h-[44px] px-5 py-2.5 text-sm',
    lg: 'min-h-[48px] px-7 py-3 text-sm sm:text-base',
  };

  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
