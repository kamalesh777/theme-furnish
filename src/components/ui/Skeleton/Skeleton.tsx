import styles from './Skeleton.module.scss';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export default function Skeleton({
  width,
  height,
  borderRadius,
  className = '',
  variant = 'rectangular',
}: SkeletonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'text':
        return { height: '1em', borderRadius: '4px' };
      case 'circular':
        return { borderRadius: '50%' };
      default:
        return {};
    }
  };

  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{
        width,
        height,
        borderRadius,
        ...getVariantStyles(),
      }}
    />
  );
}

interface SkeletonProductCardProps {
  className?: string;
}

export function SkeletonProductCard({ className = '' }: SkeletonProductCardProps) {
  return (
    <div className={`${styles.productCard} ${className}`}>
      <Skeleton height={280} className={styles.productImage} />
      <div className={styles.productContent}>
        <Skeleton height={16} width="60%" className={styles.category} />
        <Skeleton height={20} width="90%" />
        <Skeleton height={24} width="40%" className={styles.price} />
      </div>
    </div>
  );
}

interface SkeletonBlogCardProps {
  className?: string;
}

export function SkeletonBlogCard({ className = '' }: SkeletonBlogCardProps) {
  return (
    <div className={`${styles.blogCard} ${className}`}>
      <Skeleton height={200} className={styles.blogImage} />
      <div className={styles.blogContent}>
        <Skeleton height={14} width="30%" className={styles.blogMeta} />
        <Skeleton height={22} width="80%" />
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="70%" />
      </div>
    </div>
  );
}
