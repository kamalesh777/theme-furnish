'use client';

import { Suspense } from 'react';
import HeroBanner from './HeroBanner';
import FeaturedProducts from './FeaturedProducts';
import CategoryGrid from './CategoryGrid';
import Testimonials from './Testimonials';
import Newsletter from './Newsletter';
import BlogPreview from './BlogPreview';
import Brands from './Brands';
import Collections from './Collections';
import { SkeletonProductCard } from '@/components/ui/Skeleton';
import { HomeSectionConfig, BannerSlide, Testimonial } from '@/types/common';
import { Product, Category } from '@/types/product';
import { BlogPost } from '@/types/blog';

interface HomeRendererProps {
  sections: HomeSectionConfig[];
  data: {
    bannerSlides: BannerSlide[];
    featuredProducts: Product[];
    categories: Category[];
    testimonials: Testimonial[];
    blogPosts: BlogPost[];
    brands: Array<{ id: string; name: string; logo: string }>;
    collections: Array<{
      id: string;
      title: string;
      description: string;
      image: string;
      link: string;
      productCount: number;
    }>;
    videoUrl?: string;
    videoPoster?: string;
  };
}

function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="container section">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonProductCard key={i} />
        ))}
      </div>
    </div>
  );
}

export default function HomeRenderer({ sections, data }: HomeRendererProps) {
  const renderSection = (section: HomeSectionConfig, index: number) => {
    const key = `${section.type}-${index}`;

    switch (section.type) {
      case 'hero-slider':
        return (
          <HeroBanner
            key={key}
            slides={data.bannerSlides}
            variant="slider"
          />
        );

      case 'full-banner':
        return (
          <HeroBanner
            key={key}
            slides={data.bannerSlides}
            variant="full"
          />
        );

      case 'split-hero':
        return (
          <HeroBanner
            key={key}
            slides={data.bannerSlides}
            variant="split"
          />
        );

      case 'video-banner':
        return (
          <HeroBanner
            key={key}
            slides={data.bannerSlides}
            variant="video"
            videoUrl={data.videoUrl}
            videoPoster={data.videoPoster}
          />
        );

      case 'featured-products':
        return (
          <Suspense key={key} fallback={<ProductGridSkeleton count={section.props?.columns === 3 ? 6 : 8} />}>
            <FeaturedProducts
              products={data.featuredProducts}
              title={section.props?.title as string}
              columns={(section.props?.columns as 3 | 4) || 4}
              variant="grid"
            />
          </Suspense>
        );

      case 'product-grid':
        return (
          <Suspense key={key} fallback={<ProductGridSkeleton count={6} />}>
            <FeaturedProducts
              products={data.featuredProducts}
              title={section.props?.title as string}
              columns={(section.props?.columns as 3 | 4) || 3}
              variant="grid"
            />
          </Suspense>
        );

      case 'product-carousel':
        return (
          <Suspense key={key} fallback={<ProductGridSkeleton count={4} />}>
            <FeaturedProducts
              products={data.featuredProducts}
              title={section.props?.title as string}
              variant="carousel"
            />
          </Suspense>
        );

      case 'category-grid':
        return (
          <CategoryGrid
            key={key}
            categories={data.categories}
            title={section.props?.title as string}
          />
        );

      case 'featured-collections':
        return (
          <Collections
            key={key}
            collections={data.collections}
            title={section.props?.title as string}
          />
        );

      case 'testimonials':
        return (
          <Testimonials
            key={key}
            testimonials={data.testimonials}
            title={section.props?.title as string}
          />
        );

      case 'newsletter':
        return <Newsletter key={key} />;

      case 'blog-preview':
        return (
          <BlogPreview
            key={key}
            posts={data.blogPosts}
            title={section.props?.title as string}
          />
        );

      case 'brands':
        return (
          <Brands
            key={key}
            brands={data.brands}
            title={section.props?.title as string}
          />
        );

      default:
        return null;
    }
  };

  return <>{sections.map((section, index) => renderSection(section, index))}</>;
}
