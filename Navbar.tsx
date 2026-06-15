import React from 'react';

export const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`font-display font-bold tracking-tight text-white flex items-baseline ${className}`}>
      Skye<span className="text-accent-primary font-sans leading-none pb-[0.1em]">,</span>
    </div>
  );
};
