import React, { useEffect, useRef, useState } from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  eager?: boolean;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  eager = false,
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [webpFailed, setWebpFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [hasError, setHasError] = useState(false);

  const webpCandidate =
    src &&
    (src.startsWith('/images/') || src.startsWith('/assets/aistudio/')) &&
    /\.(jpg|jpeg|png)$/i.test(src)
      ? src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
      : null;

  const activeWebpSrc = !webpFailed ? webpCandidate : null;
  const activeImgSrc = retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}v=${retryCount}` : src;

  useEffect(() => {
    setHasError(false);
    setWebpFailed(false);
    setRetryCount(0);

    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  const handleImageError = () => {
    // Step 1: If WebP source failed, transparently fall back to original JPG/PNG
    if (!webpFailed && webpCandidate) {
      setWebpFailed(true);
      return;
    }
    // Step 2: Try one cache-busted reload of the original image before giving up
    if (retryCount < 1) {
      setRetryCount((c) => c + 1);
      return;
    }
    setHasError(true);
  };

  const shouldLoadEager = priority || eager;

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
        <picture className="block w-full h-full">
          {activeWebpSrc && <source srcSet={activeWebpSrc} type="image/webp" />}
          <img
            ref={imgRef}
            src={activeImgSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={shouldLoadEager ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setIsLoaded(true)}
            onError={handleImageError}
            className={`${className} relative z-[1] block w-full h-full opacity-100`}
            {...props}
          />
        </picture>
      )}
    </div>
  );
};
