'use client';

import Link from 'next/link';
import { Button, Grid, Row, Col } from 'rsuite';
import ProductCard from '@/components/product/ProductCard';
import Slider from '@/components/ui/Slider';
import { Product } from '@/types/product';
import styles from './FeaturedProducts.module.scss';

interface FeaturedProductsProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  columns?: 3 | 4;
  variant?: 'grid' | 'carousel';
  showViewAll?: boolean;
}

export default function FeaturedProducts({
  products,
  title = 'Featured Products',
  subtitle,
  columns = 4,
  variant = 'grid',
  showViewAll = true,
}: FeaturedProductsProps) {
  if (variant === 'carousel') {
    return (
      <section className={styles.section}>
        <div className="container">
          <div className={styles.header}>
            <div>
              <h2 className={styles.title}>{title}</h2>
              {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
            {showViewAll && (
              <Button appearance="link" as={Link} href="/products">
                View All
              </Button>
            )}
          </div>

          <Slider
            slidesPerView={1}
            spaceBetween={24}
            navigation
            pagination={false}
            breakpoints={{
              480: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Slider>
        </div>
      </section>
    );
  }

  // Column configuration: 3 columns = 8 (24/3), 4 columns = 6 (24/4)
  const colSize = columns === 3 ? 8 : 6;

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {showViewAll && (
            <Button appearance="link" as={Link} href="/products">
              View All
            </Button>
          )}
        </div>

        <Grid fluid>
          <Row gutter={24}>
            {products.map((product) => (
              <Col key={product.id} xs={24} sm={12} lg={colSize}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </Grid>
      </div>
    </section>
  );
}
