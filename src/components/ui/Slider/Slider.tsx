'use client';

import { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import type { SwiperProps } from 'swiper/react';
import type { SwiperOptions } from 'swiper/types';

import styles from './Slider.module.scss';

// Dynamically import Swiper to avoid SSR issues
const SwiperComponent = dynamic(
  () => import('./SwiperWrapper'),
  { ssr: false }
);

interface SliderProps {
  children: ReactNode[];
  slidesPerView?: number | 'auto';
  spaceBetween?: number;
  navigation?: boolean;
  pagination?: boolean;
  autoplay?: boolean | { delay: number; disableOnInteraction?: boolean };
  loop?: boolean;
  effect?: 'slide' | 'fade';
  breakpoints?: SwiperOptions['breakpoints'];
  className?: string;
}

export default function Slider({
  children,
  slidesPerView = 1,
  spaceBetween = 0,
  navigation = true,
  pagination = true,
  autoplay = false,
  loop = false,
  effect = 'slide',
  breakpoints,
  className = '',
}: SliderProps) {
  return (
    <div className={`${styles.sliderWrapper} ${className}`}>
      <SwiperComponent
        slidesPerView={slidesPerView}
        spaceBetween={spaceBetween}
        navigation={navigation}
        pagination={pagination}
        autoplay={autoplay}
        loop={loop}
        effect={effect}
        breakpoints={breakpoints}
      >
        {children}
      </SwiperComponent>
    </div>
  );
}
