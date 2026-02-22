'use client';

import Image from 'next/image';
import { Rate } from 'rsuite';
import Slider from '@/components/ui/Slider';
import { Testimonial } from '@/types/common';
import styles from './Testimonials.module.scss';

interface TestimonialsProps {
  testimonials: Testimonial[];
  title?: string;
  subtitle?: string;
}

export default function Testimonials({
  testimonials,
  title = 'What Our Customers Say',
  subtitle,
}: TestimonialsProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <Slider
          slidesPerView={1}
          spaceBetween={24}
          navigation
          pagination
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <div className={styles.rating}>
                <Rate defaultValue={testimonial.rating} size="xs" readOnly />
              </div>
              <p className={styles.content}>&ldquo;{testimonial.content}&rdquo;</p>
              <div className={styles.author}>
                {testimonial.avatar && (
                  <div className={styles.avatar}>
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      width={48}
                      height={48}
                    />
                  </div>
                )}
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{testimonial.author}</span>
                  {testimonial.role && (
                    <span className={styles.authorRole}>{testimonial.role}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
