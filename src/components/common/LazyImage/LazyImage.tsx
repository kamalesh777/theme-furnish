'use client';

import { useState, useRef, useEffect } from 'react';
import Image, { ImageProps } from 'next/image';
import styles from './LazyImage.module.scss';

interface LazyImageProps extends Omit<ImageProps, 'onLoad'> {
  aspectRatio?: string;
}

export default function LazyImage({
  src,
  alt,
  aspectRatio = '1/1',
  className = '',
  ...props
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px',
        threshold: 0,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={imgRef}
      className={`${styles.imageWrapper} ${className}`}
      style={{ aspectRatio }}
    >
      {!isLoaded && <div className={styles.skeleton} />}
      {isInView && (
        <Image
          src={src}
          alt={alt}
          fill
          className={`${styles.image} ${isLoaded ? styles.loaded : ''}`}
          onLoad={() => setIsLoaded(true)}
          {...props}
        />
      )}
    </div>
  );
}
