'use client';

import { useState } from 'react';
import { Button, Rate, InputNumber, Tabs, Tag } from 'rsuite';
import { Product } from '@/types/product';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/config/site.config';
import { getDiscountPercentage } from '@/lib/utils';
import styles from './ProductDetails.module.scss';

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isInCart } = useCart();

  const discount = product.compareAtPrice
    ? getDiscountPercentage(product.price, product.compareAtPrice)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className={styles.details}>
      <div className={styles.header}>
        <span className={styles.category}>{product.category.name}</span>
        <h1 className={styles.name}>{product.name}</h1>
        <div className={styles.rating}>
          <Rate defaultValue={product.rating} size="sm" readOnly />
          <span className={styles.reviewCount}>({product.reviewCount} reviews)</span>
        </div>
      </div>

      <div className={styles.price}>
        <span className={styles.currentPrice}>{formatPrice(product.price)}</span>
        {product.compareAtPrice && (
          <>
            <span className={styles.comparePrice}>{formatPrice(product.compareAtPrice)}</span>
            <Tag color="red">Save {discount}%</Tag>
          </>
        )}
      </div>

      <p className={styles.shortDescription}>{product.shortDescription}</p>

      <div className={styles.availability}>
        <span className={product.inStock ? styles.inStock : styles.outOfStock}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
        <span className={styles.sku}>SKU: {product.sku}</span>
      </div>

      <div className={styles.actions}>
        <div className={styles.quantity}>
          <span>Quantity:</span>
          <InputNumber
            value={quantity}
            onChange={(value) => setQuantity(Number(value) || 1)}
            min={1}
            max={10}
            size="lg"
          />
        </div>
        <Button
          appearance="primary"
          size="lg"
          block
          onClick={handleAddToCart}
          disabled={!product.inStock || isInCart(product.id)}
        >
          {isInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
        </Button>
        <Button appearance="ghost" size="lg" block>
          Add to Wishlist
        </Button>
      </div>

      <Tabs defaultActiveKey="description" className={styles.tabs}>
        <Tabs.Tab eventKey="description" title="Description">
          <div
            className={styles.tabContent}
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </Tabs.Tab>
        <Tabs.Tab eventKey="details" title="Details">
          <div className={styles.tabContent}>
            <table className={styles.detailsTable}>
              <tbody>
                {product.materials && product.materials.length > 0 && (
                  <tr>
                    <th>Materials</th>
                    <td>{product.materials.join(', ')}</td>
                  </tr>
                )}
                {product.dimensions && (
                  <>
                    <tr>
                      <th>Width</th>
                      <td>{product.dimensions.width} cm</td>
                    </tr>
                    <tr>
                      <th>Height</th>
                      <td>{product.dimensions.height} cm</td>
                    </tr>
                    <tr>
                      <th>Depth</th>
                      <td>{product.dimensions.depth} cm</td>
                    </tr>
                  </>
                )}
                {product.weight && (
                  <tr>
                    <th>Weight</th>
                    <td>{product.weight} kg</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Tabs.Tab>
        <Tabs.Tab eventKey="reviews" title={`Reviews (${product.reviewCount})`}>
          <div className={styles.tabContent}>
            <p>Reviews coming soon...</p>
          </div>
        </Tabs.Tab>
      </Tabs>

      <div className={styles.tags}>
        {product.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </div>
  );
}
