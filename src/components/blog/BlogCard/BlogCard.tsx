import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/types/blog';
import { formatDate } from '@/lib/utils';
import styles from './BlogCard.module.scss';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'default' | 'featured' | 'compact';
}

export default function BlogCard({ post, variant = 'default' }: BlogCardProps) {
  if (variant === 'compact') {
    return (
      <article className={styles.cardCompact}>
        <Link href={`/blog/${post.slug}`} className={styles.compactImage}>
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            sizes="80px"
          />
        </Link>
        <div className={styles.compactContent}>
          <Link href={`/blog/${post.slug}`}>
            <h4 className={styles.compactTitle}>{post.title}</h4>
          </Link>
          <span className={styles.compactDate}>{formatDate(post.publishedAt)}</span>
        </div>
      </article>
    );
  }

  if (variant === 'featured') {
    return (
      <article className={styles.cardFeatured}>
        <Link href={`/blog/${post.slug}`} className={styles.featuredImage}>
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
          />
          <div className={styles.featuredOverlay} />
        </Link>
        <div className={styles.featuredContent}>
          <div className={styles.meta}>
            <span className={styles.category}>{post.category.name}</span>
            <span className={styles.date}>{formatDate(post.publishedAt)}</span>
          </div>
          <Link href={`/blog/${post.slug}`}>
            <h2 className={styles.featuredTitle}>{post.title}</h2>
          </Link>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <div className={styles.author}>
            {post.author.avatar && (
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={40}
                height={40}
                className={styles.authorAvatar}
              />
            )}
            <span className={styles.authorName}>{post.author.name}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={styles.card}>
      <Link href={`/blog/${post.slug}`} className={styles.imageWrapper}>
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.category}>{post.category.name}</span>
          <span className={styles.date}>{formatDate(post.publishedAt)}</span>
        </div>
        <Link href={`/blog/${post.slug}`}>
          <h3 className={styles.title}>{post.title}</h3>
        </Link>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <div className={styles.footer}>
          <div className={styles.author}>
            {post.author.avatar && (
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                width={32}
                height={32}
                className={styles.authorAvatar}
              />
            )}
            <span className={styles.authorName}>{post.author.name}</span>
          </div>
          <span className={styles.readTime}>{post.readingTime} min read</span>
        </div>
      </div>
    </article>
  );
}
