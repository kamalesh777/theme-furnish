import { Grid, Row, Col } from 'rsuite';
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
    <Grid fluid>
      <Row gutter={24}>
        {posts.map((post) => (
          <Col key={post.id} xs={24} md={12} lg={8}>
            <BlogCard post={post} />
          </Col>
        ))}
      </Row>
    </Grid>
  );
}
