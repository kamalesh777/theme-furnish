import Link from 'next/link';
import styles from './not-found.module.scss';

export default function NotFound() {
  return (
    <div className={styles.notFoundPage}>
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.code}>404</h1>
          <h2>Page Not Found</h2>
          <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
          <div className={styles.actions}>
            <Link href="/" className="btn btn-primary">
              Go Home
            </Link>
            <Link href="/products" className="btn btn-secondary">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
