import Link from 'next/link';
import Image from 'next/image';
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

        <div className={styles.grid}>
          {categories.map((category) => (
            <Link
              key={category.id}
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
          ))}
        </div>
      </div>
    </section>
  );
}
