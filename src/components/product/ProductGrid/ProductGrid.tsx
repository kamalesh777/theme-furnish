import { Grid, Row, Col } from 'rsuite';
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

  if (view === 'list') {
    return (
      <div className={styles.list}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            variant="horizontal"
          />
        ))}
      </div>
    );
  }

  return (
    <Grid fluid>
      <Row gutter={24}>
        {products.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </Grid>
  );
}
