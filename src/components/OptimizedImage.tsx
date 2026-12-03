import React, { useEffect, useRef, useState } from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // If cached or decoded before hydration, mark loaded immediately so image is always visible
  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  // If local jpg/png image, generate WebP path for modern browsers
  const webpSrc =
    src && (src.endsWith('.jpg') || src.endsWith('.jpeg') || src.endsWith('.png'))
      ? src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
      : null;

  return (
    <div
      className={`relative overflow-hidden ${containerClassName} ${
        !isLoaded && !hasError ? 'bg-neutral-100' : ''
      }`}
    >
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-neutral-100 via-neutral-200/50 to-neutral-100 animate-pulse pointer-events-none"
        />
      )}

      {hasError ? (
        <div className="w-full h-full min-h-[140px] flex flex-col items-center justify-center bg-neutral-100 text-neutral-400 p-4 text-center">
          <span className="text-xs font-semibold text-neutral-600 line-clamp-1">{alt}</span>
          <span className="text-[10px] text-neutral-400 mt-1">Push Vantage Studio</span>
        </div>
      ) : (
        <picture className="w-full h-full flex items-center justify-center">
          {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`${className} relative z-[1] opacity-100`}
            {...props}
          />
        </picture>
      )}
    </div>
  );
};
