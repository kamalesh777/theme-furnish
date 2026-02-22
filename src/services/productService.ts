import productsData from '@/data/products.json';
import categoriesData from '@/data/categories.json';
import { Product, Category, ProductFilters, ProductListResponse } from '@/types/product';

const products = productsData as Product[];
const categories = categoriesData as Category[];

export async function getProducts(
  filters?: ProductFilters,
  page: number = 1,
  pageSize: number = 12
): Promise<ProductListResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...products];

  if (filters) {
    if (filters.category) {
      filtered = filtered.filter(
        (p) => p.category.slug === filters.category
      );
    }

    if (filters.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters.inStock !== undefined) {
      filtered = filtered.filter((p) => p.inStock === filters.inStock);
    }

    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter((p) =>
        filters.tags!.some((tag) => p.tags.includes(tag))
      );
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'name-asc':
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          filtered.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case 'newest':
          filtered.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          break;
        case 'popular':
          filtered.sort((a, b) => b.reviewCount - a.reviewCount);
          break;
      }
    }
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const paginatedProducts = filtered.slice(startIndex, startIndex + pageSize);

  return {
    products: paginatedProducts,
    total,
    page,
    pageSize,
    totalPages,
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return products.find((p) => p.slug === slug) || null;
}

export async function getFeaturedProducts(limit: number = 8): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return products.filter((p) => p.isFeatured).slice(0, limit);
}

export async function getNewProducts(limit: number = 8): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return products.filter((p) => p.isNew).slice(0, limit);
}

export async function getSaleProducts(limit: number = 8): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return products.filter((p) => p.isOnSale).slice(0, limit);
}

export async function getRelatedProducts(
  productId: string,
  categorySlug: string,
  limit: number = 4
): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return products
    .filter((p) => p.id !== productId && p.category.slug === categorySlug)
    .slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return categories.find((c) => c.slug === slug) || null;
}

export async function searchProducts(query: string): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}
