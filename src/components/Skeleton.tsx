import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`animate-pulse bg-paper-2 border border-[var(--color-hairline)] ${className}`}></div>
  );
};
