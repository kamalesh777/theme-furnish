'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SelectPicker, Pagination, Loader } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import ProductGrid from '@/components/product/ProductGrid';
import ViewToggle from '@/components/product/ViewToggle';
import { SkeletonProductCard } from '@/components/ui/Skeleton';
import { getProducts, getCategories } from '@/services/productService';
import { Product, Category, ViewMode, ProductFilters } from '@/types/product';
import styles from './products.module.scss';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name: A to Z', value: 'name-asc' },
  { label: 'Name: Z to A', value: 'name-desc' },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<ViewMode>('grid');

  const category = searchParams.get('category') || undefined;
  const sortBy = (searchParams.get('sort') as ProductFilters['sortBy']) || 'newest';

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const [productsData, categoriesData] = await Promise.all([
        getProducts({ category, sortBy }, page, 12),
        getCategories(),
      ]);
      setProducts(productsData.products);
      setTotal(productsData.total);
      setCategories(categoriesData);
      setIsLoading(false);
    };

    fetchData();
  }, [category, sortBy, page]);

  const handleCategoryChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('category', value);
    } else {
      params.delete('category');
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleSortChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('sort', value);
    } else {
      params.delete('sort');
    }
    router.push(`/products?${params.toString()}`);
  };

  const categoryOptions = categories.map((cat) => ({
    label: `${cat.name} (${cat.productCount})`,
    value: cat.slug,
  }));

  return (
    <>
      <Breadcrumb items={[{ label: 'Products' }]} />

      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <h1>Products</h1>
            <p className={styles.results}>{total} products found</p>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.filters}>
              <SelectPicker
                data={categoryOptions}
                value={category}
                onChange={handleCategoryChange}
                placeholder="All Categories"
                searchable={false}
                cleanable
                style={{ width: 200 }}
              />
              <SelectPicker
                data={sortOptions}
                value={sortBy}
                onChange={handleSortChange}
                placeholder="Sort by"
                searchable={false}
                cleanable={false}
                style={{ width: 180 }}
              />
            </div>
            <ViewToggle view={view} onChange={setView} />
          </div>

          {isLoading ? (
            <div className={styles.loading}>
              <div className={styles.skeletonGrid}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <SkeletonProductCard key={i} />
                ))}
              </div>
            </div>
          ) : (
            <>
              <ProductGrid products={products} view={view} />

              {total > 12 && (
                <div className={styles.pagination}>
                  <Pagination
                    prev
                    next
                    size="md"
                    total={total}
                    limit={12}
                    activePage={page}
                    onChangePage={setPage}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className={styles.page}>
          <div className="container">
            <Loader center size="lg" />
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
