import { Grid, Row, Col } from 'rsuite';
import styles from './Brands.module.scss';

interface BrandsProps {
  brands: Array<{ id: string; name: string; logo: string }>;
  title?: string;
}

export default function Brands({
  brands,
  title = 'Our Partners',
}: BrandsProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        {title && <h2 className={styles.title}>{title}</h2>}
        <Grid fluid>
          <Row gutter={16}>
            {brands.map((brand) => (
              <Col key={brand.id} xs={12} sm={8} md={4}>
                <div className={styles.brand}>
                  <span className={styles.brandName}>{brand.name}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Grid>
      </div>
    </section>
  );
}
