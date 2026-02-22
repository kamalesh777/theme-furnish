import Link from 'next/link';
import { Button } from 'rsuite';
import BlogCard from '@/components/blog/BlogCard';
import { BlogPost } from '@/types/blog';
import styles from './BlogPreview.module.scss';

interface BlogPreviewProps {
  posts: BlogPost[];
  title?: string;
  subtitle?: string;
}

export default function BlogPreview({
  posts,
  title = 'From Our Blog',
  subtitle,
}: BlogPreviewProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          <Button appearance="link" as={Link} href="/blog">
            View All Posts
          </Button>
        </div>

        <div className={styles.grid}>
          {posts.slice(0, 3).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
