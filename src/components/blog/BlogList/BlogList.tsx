import BlogCard from '../BlogCard';
import { BlogPost } from '@/types/blog';
import styles from './BlogList.module.scss';

interface BlogListProps {
  posts: BlogPost[];
}

export default function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No posts found</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
