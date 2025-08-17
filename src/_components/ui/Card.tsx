// ========================================
// File: src/_components/ui/Card.tsx
// ========================================

import { HTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'ghost';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'rounded-lg transition-all',
          {
            'bg-white shadow-lg': variant === 'default',
            'bg-white border-2 border-gray-200': variant === 'bordered',
            'bg-gray-50': variant === 'ghost',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';