import Link from 'next/link';
import Image from 'next/image';
import { Grid, Row, Col } from 'rsuite';
import { Category } from '@/types/product';
import styles from './CategoryGrid.module.scss';

interface CategoryGridProps {
  categories: Category[];
  title?: string;
  subtitle?: string;
}

export default function CategoryGrid({
  categories,
  title = 'Shop by Category',
  subtitle,
}: CategoryGridProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <Grid fluid>
          <Row gutter={16}>
            {categories.map((category) => (
              <Col key={category.id} xs={24} sm={12} md={8} lg={4}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className={styles.card}
                >
                  <div className={styles.imageWrapper}>
                    {category.image && (
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                      />
                    )}
                    <div className={styles.overlay} />
                  </div>
                  <div className={styles.content}>
                    <h3 className={styles.categoryName}>{category.name}</h3>
                    <span className={styles.productCount}>
                      {category.productCount} Products
                    </span>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Grid>
      </div>
    </section>
  );
}
