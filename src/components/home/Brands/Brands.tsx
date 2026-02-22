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
        <div className={styles.grid}>
          {brands.map((brand) => (
            <div key={brand.id} className={styles.brand}>
              <span className={styles.brandName}>{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
