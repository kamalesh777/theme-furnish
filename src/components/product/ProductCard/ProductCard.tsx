'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button, Rate, Badge } from 'rsuite';
import { Product } from '@/types/product';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/config/site.config';
import { getDiscountPercentage } from '@/lib/utils';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'horizontal';
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addToCart, isInCart } = useCart();
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const discount = product.compareAtPrice
    ? getDiscountPercentage(product.price, product.compareAtPrice)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  if (variant === 'horizontal') {
    return (
      <article className={styles.cardHorizontal}>
        <Link href={`/products/${product.slug}`} className={styles.imageWrapper}>
          <Image
            src={primaryImage?.url || ''}
            alt={primaryImage?.alt || product.name}
            fill
            sizes="200px"
          />
          {product.isNew && <span className={styles.badge}>New</span>}
          {discount > 0 && <span className={`${styles.badge} ${styles.sale}`}>-{discount}%</span>}
        </Link>
        <div className={styles.content}>
          <span className={styles.category}>{product.category.name}</span>
          <Link href={`/products/${product.slug}`}>
            <h3 className={styles.name}>{product.name}</h3>
          </Link>
          <p className={styles.description}>{product.shortDescription}</p>
          <div className={styles.rating}>
            <Rate defaultValue={product.rating} size="xs" readOnly />
            <span className={styles.reviewCount}>({product.reviewCount})</span>
          </div>
          <div className={styles.priceRow}>
            <div className={styles.price}>
              <span className={styles.currentPrice}>{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className={styles.comparePrice}>{formatPrice(product.compareAtPrice)}</span>
              )}
            </div>
            <Button
              appearance="primary"
              size="sm"
              onClick={handleAddToCart}
              disabled={!product.inStock || isInCart(product.id)}
            >
              {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
            </Button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={styles.card}>
      <Link href={`/products/${product.slug}`} className={styles.imageWrapper}>
        <Image
          src={primaryImage?.url || ''}
          alt={primaryImage?.alt || product.name}
          fill
          sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className={styles.badges}>
          {product.isNew && <span className={styles.badge}>New</span>}
          {discount > 0 && <span className={`${styles.badge} ${styles.sale}`}>-{discount}%</span>}
        </div>
        <div className={styles.actions}>
          <button
            className={styles.actionBtn}
            onClick={handleAddToCart}
            disabled={!product.inStock || isInCart(product.id)}
            aria-label="Add to cart"
          >
            {isInCart(product.id) ? <CheckIcon /> : <CartIcon />}
          </button>
          <button className={styles.actionBtn} aria-label="Quick view">
            <EyeIcon />
          </button>
          <button className={styles.actionBtn} aria-label="Add to wishlist">
            <HeartIcon />
          </button>
        </div>
      </Link>
      <div className={styles.content}>
        <span className={styles.category}>{product.category.name}</span>
        <Link href={`/products/${product.slug}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <div className={styles.rating}>
          <Rate defaultValue={product.rating} size="xs" readOnly />
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>
        <div className={styles.price}>
          <span className={styles.currentPrice}>{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className={styles.comparePrice}>{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
        {!product.inStock && <span className={styles.outOfStock}>Out of Stock</span>}
      </div>
    </article>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
