import { Suspense } from 'react';
import HomeRenderer from '@/components/home/HomeRenderer';
import { getHomeVariant, getHomeConfig } from '@/services/homeService';
import { getBannerSlides, getTestimonials, getBrands, getCollections, getVideoConfig } from '@/services/homeService';
import { getFeaturedProducts, getCategories } from '@/services/productService';
import { getRecentPosts } from '@/services/blogService';
import { SkeletonProductCard } from '@/components/ui/Skeleton';

function LoadingSkeleton() {
  return (
    <div className="container section">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonProductCard key={i} />
        ))}
      </div>
    </div>
  );
}

interface HomePageProps {
  searchParams: Promise<{ variant?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const variant = getHomeVariant(params.variant || null);
  const config = getHomeConfig(variant);

  const [
    bannerSlides,
    featuredProducts,
    categories,
    testimonials,
    blogPosts,
    brands,
    collections,
    videoConfig,
  ] = await Promise.all([
    getBannerSlides(),
    getFeaturedProducts(8),
    getCategories(),
    getTestimonials(),
    getRecentPosts(3),
    getBrands(),
    getCollections(),
    getVideoConfig(),
  ]);

  const data = {
    bannerSlides,
    featuredProducts,
    categories,
    testimonials,
    blogPosts,
    brands,
    collections,
    videoUrl: videoConfig.videoUrl,
    videoPoster: videoConfig.videoPoster,
  };

  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <HomeRenderer sections={config.sections} data={data} />
    </Suspense>
  );
}
