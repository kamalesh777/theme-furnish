import { Metadata } from 'next';
import { Grid, Row, Col } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import BlogList from '@/components/blog/BlogList';
import BlogCard from '@/components/blog/BlogCard';
import { generateSEO } from '@/components/common/SEO';
import { getBlogPosts, getPopularPosts, getBlogCategories } from '@/services/blogService';
import styles from './blog.module.scss';

export const metadata: Metadata = generateSEO({
  title: 'Blog',
  description: 'Discover interior design tips, furniture guides, and home decor inspiration.',
  url: '/blog',
});

export default async function BlogPage() {
  const [postsData, popularPosts, categories] = await Promise.all([
    getBlogPosts(undefined, 1, 9),
    getPopularPosts(5),
    getBlogCategories(),
  ]);

  return (
    <>
      <Breadcrumb items={[{ label: 'Blog' }]} />

      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <h1>Our Blog</h1>
            <p>Discover interior design tips, furniture guides, and home decor inspiration.</p>
          </div>

          <Grid fluid>
            <Row gutter={48}>
              <Col xs={24} lg={16}>
                <BlogList posts={postsData.posts} />
              </Col>

              <Col xs={24} lg={8}>
                <aside className={styles.sidebar}>
                  <div className={styles.widget}>
                    <h3 className={styles.widgetTitle}>Categories</h3>
                    <ul className={styles.categoryList}>
                      {categories.map((category) => (
                        <li key={category.id}>
                          <a href={`/blog?category=${category.slug}`}>
                            {category.name}
                            <span>({category.postCount})</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.widget}>
                    <h3 className={styles.widgetTitle}>Popular Posts</h3>
                    <div className={styles.popularPosts}>
                      {popularPosts.map((post) => (
                        <BlogCard key={post.id} post={post} variant="compact" />
                      ))}
                    </div>
                  </div>
                </aside>
              </Col>
            </Row>
          </Grid>
        </div>
      </div>
    </>
  );
}
