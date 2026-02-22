import ProductCard from '../ProductCard';
import { Product, ViewMode } from '@/types/product';
import styles from './ProductGrid.module.scss';

interface ProductGridProps {
  products: Product[];
  view: ViewMode;
}

export default function ProductGrid({ products, view }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No products found</p>
      </div>
    );
  }

  return (
    <div className={`${styles.grid} ${styles[view]}`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          variant={view === 'list' ? 'horizontal' : 'default'}
        />
      ))}
    </div>
  );
}
