import React from 'react';

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/9a8b044f52baea8ef8e03f0e729769ad_tplv-tiktokx-cropcenter_1080_1080-Photoroom_3ab02e78.png';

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
      style={{ width: size * 1.45, height: size }}
      className={`relative overflow-hidden flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_URL}
        alt="Push Vantage Ltd Official Logo"
        decoding="async"
        className="w-[112%] max-w-none h-auto pointer-events-none"
      />
    </div>
  );
};

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-10 w-[62px]',
    md: 'h-13 sm:h-15 w-[82px] sm:w-[96px]',
    lg: 'h-20 sm:h-24 w-[132px] sm:w-[156px]',
    xl: 'h-28 sm:h-32 w-[180px] sm:w-[210px]',
  }[size];

  return (
    <div className={`inline-flex items-center justify-center select-none shrink-0 ${className}`}>
      <div className={`relative overflow-hidden flex items-center justify-center ${sizeClasses}`}>
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Push Vantage Ltd — Industrial Safety & Protective Solutions"
          decoding="async"
          className="w-[112%] max-w-none h-auto object-contain transition-transform duration-200 hover:scale-105"
        />
      </div>
    </div>
  );
};
