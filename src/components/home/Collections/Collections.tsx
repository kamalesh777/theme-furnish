import Link from 'next/link';
import Image from 'next/image';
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
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.grid}>
          {collections.map((collection, index) => (
            <Link
              key={collection.id}
              href={collection.link}
              className={`${styles.card} ${index === 0 ? styles.featured : ''}`}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes={index === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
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
          ))}
        </div>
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
