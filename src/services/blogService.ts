import blogsData from '@/data/blogs.json';
import { BlogPost, BlogCategory, BlogListResponse, BlogFilters } from '@/types/blog';

const posts = blogsData as BlogPost[];

export async function getBlogPosts(
  filters?: BlogFilters,
  page: number = 1,
  pageSize: number = 9
): Promise<BlogListResponse> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...posts];

  if (filters) {
    if (filters.category) {
      filtered = filtered.filter((p) => p.category.slug === filters.category);
    }

    if (filters.tag) {
      filtered = filtered.filter((p) => p.tags.includes(filters.tag!));
    }

    if (filters.author) {
      filtered = filtered.filter((p) => p.author.id === filters.author);
    }

    if (filters.search) {
      const lowerSearch = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(lowerSearch) ||
          p.excerpt.toLowerCase().includes(lowerSearch)
      );
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'newest':
          filtered.sort(
            (a, b) =>
              new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
          break;
        case 'oldest':
          filtered.sort(
            (a, b) =>
              new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
          );
          break;
        case 'popular':
          filtered.sort((a, b) => b.views - a.views);
          break;
      }
    }
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const paginatedPosts = filtered.slice(startIndex, startIndex + pageSize);

  return {
    posts: paginatedPosts,
    total,
    page,
    pageSize,
    totalPages,
  };
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return posts.find((p) => p.slug === slug) || null;
}

export async function getRecentPosts(limit: number = 3): Promise<BlogPost[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [...posts]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit);
}

export async function getPopularPosts(limit: number = 5): Promise<BlogPost[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [...posts].sort((a, b) => b.views - a.views).slice(0, limit);
}

export async function getRelatedPosts(
  postId: string,
  categorySlug: string,
  limit: number = 3
): Promise<BlogPost[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return posts
    .filter((p) => p.id !== postId && p.category.slug === categorySlug)
    .slice(0, limit);
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const categoryMap = new Map<string, BlogCategory>();

  posts.forEach((post) => {
    const existing = categoryMap.get(post.category.id);
    if (existing) {
      existing.postCount++;
    } else {
      categoryMap.set(post.category.id, { ...post.category });
    }
  });

  return Array.from(categoryMap.values());
}

export async function getAllTags(): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const tagSet = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tagSet.add(tag));
  });

  return Array.from(tagSet).sort();
}
