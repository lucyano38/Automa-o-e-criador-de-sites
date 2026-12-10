import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`animate-pulse bg-paper-2 border border-[#E4E0D5] ${className}`}></div>
  );
};
