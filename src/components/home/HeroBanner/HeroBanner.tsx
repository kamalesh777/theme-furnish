'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from 'rsuite';
import Slider from '@/components/ui/Slider';
import { BannerSlide } from '@/types/common';
import styles from './HeroBanner.module.scss';

interface HeroBannerProps {
  slides: BannerSlide[];
  variant?: 'slider' | 'full' | 'split' | 'video';
  videoUrl?: string;
  videoPoster?: string;
}

export default function HeroBanner({
  slides,
  variant = 'slider',
  videoUrl,
  videoPoster,
}: HeroBannerProps) {
  if (variant === 'video' && videoUrl) {
    return (
      <section className={styles.videoBanner}>
        <div className={styles.videoWrapper}>
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={videoPoster}
            className={styles.video}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
          <div className={styles.videoOverlay}>
            <div className={styles.videoContent}>
              <h1>Discover Modern Living</h1>
              <p>Furniture that transforms your space</p>
              <Button appearance="primary" size="lg" as={Link} href="/products">
                Shop Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'split') {
    const slide = slides[0];
    return (
      <section className={styles.splitBanner}>
        <div className={styles.splitContent}>
          <div className={styles.splitText}>
            {slide.subtitle && <span className={styles.subtitle}>{slide.subtitle}</span>}
            <h1>{slide.title}</h1>
            {slide.description && <p>{slide.description}</p>}
            <div className={styles.buttonGroup}>
              {slide.buttonText && (
                <Button appearance="primary" size="lg" as={Link} href={slide.buttonLink || '/products'}>
                  {slide.buttonText}
                </Button>
              )}
              {slide.secondaryButtonText && (
                <Button appearance="ghost" size="lg" as={Link} href={slide.secondaryButtonLink || '/about'}>
                  {slide.secondaryButtonText}
                </Button>
              )}
            </div>
          </div>
          <div className={styles.splitImage}>
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              sizes="50vw"
            />
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'full') {
    const slide = slides[0];
    return (
      <section className={styles.fullBanner}>
        <div className={styles.bannerImage}>
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className={styles.bannerOverlay}>
          <div className={`container ${styles.bannerContent}`} data-align={slide.alignment}>
            <div className={styles.contentInner} data-text-color={slide.textColor}>
              {slide.subtitle && <span className={styles.subtitle}>{slide.subtitle}</span>}
              <h1>{slide.title}</h1>
              {slide.description && <p>{slide.description}</p>}
              <div className={styles.buttonGroup}>
                {slide.buttonText && (
                  <Button appearance="primary" size="lg" as={Link} href={slide.buttonLink || '/products'}>
                    {slide.buttonText}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.heroBanner}>
      <Slider
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        effect="fade"
        navigation
        pagination
      >
        {slides.map((slide) => (
          <div key={slide.id} className={styles.slide}>
            <div className={styles.slideImage}>
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                sizes="100vw"
              />
            </div>
            <div className={styles.slideOverlay}>
              <div className={`container ${styles.slideContent}`} data-align={slide.alignment}>
                <div className={styles.contentInner} data-text-color={slide.textColor}>
                  {slide.subtitle && <span className={styles.subtitle}>{slide.subtitle}</span>}
                  <h1>{slide.title}</h1>
                  {slide.description && <p>{slide.description}</p>}
                  <div className={styles.buttonGroup}>
                    {slide.buttonText && (
                      <Button appearance="primary" size="lg" as={Link} href={slide.buttonLink || '/products'}>
                        {slide.buttonText}
                      </Button>
                    )}
                    {slide.secondaryButtonText && (
                      <Button appearance="ghost" size="lg" as={Link} href={slide.secondaryButtonLink || '/about'}>
                        {slide.secondaryButtonText}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
