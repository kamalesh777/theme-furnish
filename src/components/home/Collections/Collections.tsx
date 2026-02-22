import Link from 'next/link';
import Image from 'next/image';
import { Grid, Row, Col } from 'rsuite';
import styles from './Collections.module.scss';

interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  productCount: number;
}

interface CollectionsProps {
  collections: Collection[];
  title?: string;
}

export default function Collections({
  collections,
  title = 'Featured Collections',
}: CollectionsProps) {
  const [featured, ...rest] = collections;

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <Grid fluid>
          <Row gutter={16}>
            {/* Featured collection - spans full width on mobile, half on desktop */}
            {featured && (
              <Col xs={24} lg={12}>
                <Link href={featured.link} className={`${styles.card} ${styles.featured}`}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className={styles.overlay} />
                  </div>
                  <div className={styles.content}>
                    <h3 className={styles.collectionTitle}>{featured.title}</h3>
                    <p className={styles.description}>{featured.description}</p>
                    <span className={styles.link}>
                      Shop Collection
                      <ArrowIcon />
                    </span>
                  </div>
                </Link>
              </Col>
            )}
            {/* Other collections */}
            <Col xs={24} lg={12}>
              <Row gutter={16}>
                {rest.map((collection) => (
                  <Col key={collection.id} xs={24} md={12}>
                    <Link href={collection.link} className={styles.card}>
                      <div className={styles.imageWrapper}>
                        <Image
                          src={collection.image}
                          alt={collection.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                        />
                        <div className={styles.overlay} />
                      </div>
                      <div className={styles.content}>
                        <h3 className={styles.collectionTitle}>{collection.title}</h3>
                        <p className={styles.description}>{collection.description}</p>
                        <span className={styles.link}>
                          Shop Collection
                          <ArrowIcon />
                        </span>
                      </div>
                    </Link>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Grid>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
