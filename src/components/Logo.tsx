import React from 'react';

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/08527e78-a2b5-423d-afc0-5f4b3cb2ae2c-Photoroom_e38fd887.png';
export const OFFICIAL_LOGO_WEBP =
  '/assets/aistudio/08527e78-a2b5-423d-afc0-5f4b3cb2ae2c-Photoroom_e38fd887.webp';

interface LogoProps {
  variant?: 'light' | 'dark' | 'color' | 'full' | 'mark-only';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const PvBrandMark: React.FC<{ size?: number; className?: string }> = ({
  size = 44,
  className = '',
}) => {
  return (
    <div
      style={{ height: size }}
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <picture className="h-full w-auto block">
        <source srcSet={OFFICIAL_LOGO_WEBP} type="image/webp" />
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Push Vantage Ltd Official Logo"
          decoding="async"
          fetchPriority="high"
          className="h-full w-auto object-contain pointer-events-none"
        />
      </picture>
    </div>
  );
};

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-12 w-auto max-w-full',
    md: 'h-14 sm:h-[76px] w-auto max-w-[170px] sm:max-w-[250px]',
    lg: 'h-28 sm:h-32 w-auto max-w-full',
    xl: 'h-36 sm:h-40 w-auto max-w-full',
  }[size];

  return (
    <div className={`inline-flex items-center justify-center select-none shrink-0 ${className}`}>
      <picture className="block">
        <source srcSet={OFFICIAL_LOGO_WEBP} type="image/webp" />
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Push Vantage Ltd — Strategy. Execution. Results."
          decoding="sync"
          fetchPriority="high"
          className={`${sizeClasses} object-contain transition-transform duration-200 hover:scale-105`}
        />
      </picture>
    </div>
  );
};
