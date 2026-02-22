'use client';

import { useEffect } from 'react';
import styles from './error.module.scss';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.errorPage}>
      <div className="container">
        <div className={styles.content}>
          <h1>Something went wrong</h1>
          <p>We apologize for the inconvenience. Please try again.</p>
          <button className="btn btn-primary" onClick={reset}>
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
