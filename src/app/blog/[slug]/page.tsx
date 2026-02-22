import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Tag, Grid, Row, Col } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import BlogCard from '@/components/blog/BlogCard';
import { generateSEO, generateBlogSchema } from '@/components/common/SEO';
import { getBlogPostBySlug, getRelatedPosts } from '@/services/blogService';
import { formatDate } from '@/lib/utils';
import styles from './post.module.scss';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getBlogPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return generateSEO({
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    image: post.featuredImage,
    url: `/blog/${post.slug}`,
    type: 'article',
    publishedAt: post.publishedAt,
    modifiedAt: post.updatedAt,
    author: post.author.name,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const resolvedParams = await params;
  const post = await getBlogPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.id, post.category.slug, 3);

  const blogSchema = generateBlogSchema({
    title: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    author: post.author.name,
    publishedAt: post.publishedAt,
    modifiedAt: post.updatedAt,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <Breadcrumb
        items={[
          { label: 'Blog', href: '/blog' },
          { label: post.category.name, href: `/blog?category=${post.category.slug}` },
          { label: post.title },
        ]}
      />

      <article className={styles.article}>
        <div className="container">
          <header className={styles.header}>
            <div className={styles.meta}>
              <Link href={`/blog?category=${post.category.slug}`} className={styles.category}>
                {post.category.name}
              </Link>
              <span className={styles.date}>{formatDate(post.publishedAt)}</span>
              <span className={styles.readTime}>{post.readingTime} min read</span>
            </div>
            <h1 className={styles.title}>{post.title}</h1>
            <div className={styles.author}>
              {post.author.avatar && (
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={48}
                  height={48}
                  className={styles.authorAvatar}
                />
              )}
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>{post.author.name}</span>
                {post.author.bio && <span className={styles.authorBio}>{post.author.bio}</span>}
              </div>
            </div>
          </header>

          <div className={styles.featuredImage}>
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
          </div>

          <div className={styles.content}>
            <div
              className={styles.body}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className={styles.tags}>
              <span>Tags:</span>
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className={styles.relatedSection}>
          <div className="container">
            <h2 className={styles.relatedTitle}>Related Posts</h2>
            <Grid fluid>
              <Row gutter={24}>
                {relatedPosts.map((relatedPost) => (
                  <Col key={relatedPost.id} xs={24} md={12} lg={8}>
                    <BlogCard post={relatedPost} />
                  </Col>
                ))}
              </Row>
            </Grid>
          </div>
        </section>
      )}
    </>
  );
}
