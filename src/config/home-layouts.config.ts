import { HomeConfig, HomeLayoutVariant, HomeSectionConfig } from '@/types/common';

export const homeLayouts: Record<HomeLayoutVariant, HomeSectionConfig[]> = {
  'home-1': [
    { type: 'hero-slider' },
    { type: 'featured-products', props: { title: 'Featured Products', columns: 4 } },
    { type: 'category-grid', props: { title: 'Shop by Category' } },
    { type: 'newsletter' },
  ],
  'home-2': [
    { type: 'full-banner' },
    { type: 'product-grid', props: { title: 'Our Collection', columns: 3 } },
    { type: 'testimonials', props: { title: 'What Our Customers Say' } },
    { type: 'newsletter' },
  ],
  'home-3': [
    { type: 'split-hero' },
    { type: 'featured-collections', props: { title: 'Featured Collections' } },
    { type: 'blog-preview', props: { title: 'From Our Blog' } },
    { type: 'newsletter' },
  ],
  'home-4': [
    { type: 'video-banner' },
    { type: 'product-carousel', props: { title: 'Trending Now' } },
    { type: 'brands', props: { title: 'Our Partners' } },
    { type: 'newsletter' },
  ],
};

export const getHomeConfig = (variant: HomeLayoutVariant): HomeConfig => {
  return {
    variant,
    sections: homeLayouts[variant] || homeLayouts['home-1'],
  };
};

export const defaultHomeVariant: HomeLayoutVariant = 'home-1';

export const isValidVariant = (variant: string | null): variant is HomeLayoutVariant => {
  if (!variant) return false;
  return ['home-1', 'home-2', 'home-3', 'home-4'].includes(variant);
};
