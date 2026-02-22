'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button, InputNumber, Message, toaster, Grid, Row, Col } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/config/site.config';
import styles from './cart.module.scss';

export default function CartPage() {
  const { items, subtotal, tax, shipping, total, updateQuantity, removeItem, clearCart, isLoading } = useCart();

  const handleQuantityChange = (productId: string, quantity: number) => {
    updateQuantity(productId, quantity);
  };

  const handleRemoveItem = (productId: string, productName: string) => {
    removeItem(productId);
    toaster.push(
      <Message type="info" showIcon closable>
        {productName} removed from cart
      </Message>,
      { placement: 'topCenter' }
    );
  };

  if (isLoading) {
    return (
      <>
        <Breadcrumb items={[{ label: 'Cart' }]} />
        <div className={styles.page}>
          <div className="container">
            <p>Loading cart...</p>
          </div>
        </div>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <Breadcrumb items={[{ label: 'Cart' }]} />
        <div className={styles.page}>
          <div className="container">
            <div className={styles.emptyCart}>
              <EmptyCartIcon />
              <h2>Your cart is empty</h2>
              <p>Looks like you haven&apos;t added any items to your cart yet.</p>
              <Button appearance="primary" size="lg" as={Link} href="/products">
                Start Shopping
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <div className={styles.page}>
        <div className="container">
          <h1 className={styles.title}>Shopping Cart</h1>

          <Grid fluid>
            <Row gutter={48}>
              <Col xs={24} lg={16}>
                <div className={styles.cartHeader}>
                  <span>Product</span>
                  <span>Price</span>
                  <span>Quantity</span>
                  <span>Total</span>
                  <span></span>
                </div>

                {items.map((item) => (
                  <div key={item.productId} className={styles.cartItem}>
                    <div className={styles.itemProduct}>
                      <Link href={`/products/${item.slug}`} className={styles.itemImage}>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="100px"
                        />
                      </Link>
                      <div className={styles.itemInfo}>
                        <Link href={`/products/${item.slug}`} className={styles.itemName}>
                          {item.name}
                        </Link>
                      </div>
                    </div>
                    <div className={styles.itemPrice}>{formatPrice(item.price)}</div>
                    <div className={styles.itemQuantity}>
                      <InputNumber
                        value={item.quantity}
                        onChange={(value) => handleQuantityChange(item.productId, Number(value))}
                        min={1}
                        max={10}
                        size="sm"
                      />
                    </div>
                    <div className={styles.itemTotal}>
                      {formatPrice(item.price * item.quantity)}
                    </div>
                    <button
                      className={styles.removeBtn}
                      onClick={() => handleRemoveItem(item.productId, item.name)}
                      aria-label="Remove item"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                ))}

                <div className={styles.cartActions}>
                  <Button appearance="ghost" as={Link} href="/products">
                    Continue Shopping
                  </Button>
                  <Button appearance="subtle" onClick={clearCart}>
                    Clear Cart
                  </Button>
                </div>
              </Col>

              <Col xs={24} lg={8}>
                <div className={styles.cartSummary}>
                  <h3>Order Summary</h3>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Tax</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className={`${styles.summaryRow} ${styles.total}`}>
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className={styles.freeShipping}>
                      Add {formatPrice(100 - subtotal)} more for free shipping!
                    </p>
                  )}
                  <Button appearance="primary" size="lg" block as={Link} href="/checkout">
                    Proceed to Checkout
                  </Button>
                  <p className={styles.secureCheckout}>
                    <LockIcon /> Secure checkout
                  </p>
                </div>
              </Col>
            </Row>
          </Grid>
        </div>
      </div>
    </>
  );
}

function EmptyCartIcon() {
  return (
    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
