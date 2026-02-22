'use client';

import { ReactNode } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import type { SwiperOptions } from 'swiper/types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import styles from './Slider.module.scss';

interface SwiperWrapperProps {
  children: ReactNode[];
  slidesPerView?: number | 'auto';
  spaceBetween?: number;
  navigation?: boolean;
  pagination?: boolean;
  autoplay?: boolean | { delay: number; disableOnInteraction?: boolean };
  loop?: boolean;
  effect?: 'slide' | 'fade';
  breakpoints?: SwiperOptions['breakpoints'];
}

export default function SwiperWrapper({
  children,
  slidesPerView = 1,
  spaceBetween = 0,
  navigation = true,
  pagination = true,
  autoplay = false,
  loop = false,
  effect = 'slide',
  breakpoints,
}: SwiperWrapperProps) {
  const modules = [Navigation, Pagination, Autoplay];
  if (effect === 'fade') {
    modules.push(EffectFade);
  }

  return (
    <Swiper
      modules={modules}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      navigation={navigation}
      pagination={pagination ? { clickable: true } : false}
      autoplay={
        autoplay
          ? typeof autoplay === 'boolean'
            ? { delay: 5000, disableOnInteraction: false }
            : autoplay
          : false
      }
      loop={loop}
      effect={effect}
      breakpoints={breakpoints}
      className={styles.slider}
    >
      {children.map((child, index) => (
        <SwiperSlide key={index}>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
}
