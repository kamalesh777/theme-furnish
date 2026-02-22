'use client';

import { useState } from 'react';
import { Input, InputGroup, Button, Message, toaster } from 'rsuite';
import { isValidEmail } from '@/lib/utils';
import styles from './Newsletter.module.scss';

interface NewsletterProps {
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'dark' | 'minimal';
}

export default function Newsletter({
  title = 'Subscribe to Our Newsletter',
  subtitle = 'Get the latest updates on new arrivals and exclusive offers.',
  variant = 'default',
}: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !isValidEmail(email)) {
      toaster.push(
        <Message type="error" showIcon closable>
          Please enter a valid email address
        </Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toaster.push(
      <Message type="success" showIcon closable>
        Thank you for subscribing!
      </Message>,
      { placement: 'topCenter' }
    );

    setEmail('');
    setIsLoading(false);
  };

  return (
    <section className={`${styles.section} ${styles[variant]}`}>
      <div className="container">
        <div className={styles.content}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>{subtitle}</p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <InputGroup inside className={styles.inputGroup}>
              <Input
                placeholder="Enter your email address"
                value={email}
                onChange={setEmail}
                type="email"
              />
              <InputGroup.Button
                loading={isLoading}
                disabled={isLoading}
                type="submit"
              >
                Subscribe
              </InputGroup.Button>
            </InputGroup>
          </form>
          <p className={styles.privacy}>
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  );
}
