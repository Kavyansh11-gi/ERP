/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { HTMLAttributes } from 'react';

export const Card = React.forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`bg-white/90 dark:bg-zinc-900/90 backdrop-blur-[10px] border border-slate-200/80 dark:border-white/[0.08] rounded-[20px] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_8px_24px_rgba(0,0,0,0.3)] hover:translate-y-[-2px] transition-all duration-300 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  return <div className={`p-6 border-b border-slate-100 dark:border-zinc-800/80 ${className}`}>{children}</div>;
};

export const CardTitle = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  return <h3 className={`text-base font-bold tracking-tight text-slate-800 dark:text-zinc-50 ${className}`}>{children}</h3>;
};

export const CardDescription = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  return <p className={`text-xs md:text-sm text-slate-400 dark:text-zinc-400 mt-1 ${className}`}>{children}</p>;
};

export const CardContent = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};
