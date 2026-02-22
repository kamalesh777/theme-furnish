export interface BlogAuthor {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  postCount: number;
}

export interface BlogComment {
  id: string;
  author: string;
  email: string;
  content: string;
  date: string;
  replies?: BlogComment[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: BlogAuthor;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  comments?: BlogComment[];
  commentCount: number;
  views: number;
}

export interface BlogListResponse {
  posts: BlogPost[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface BlogFilters {
  category?: string;
  tag?: string;
  author?: string;
  search?: string;
  sortBy?: 'newest' | 'oldest' | 'popular';
}
