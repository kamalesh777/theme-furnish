import homeConfigData from '@/data/home-config.json';
import { BannerSlide, Testimonial, HomeLayoutVariant } from '@/types/common';
import { getHomeConfig as getLayoutConfig, isValidVariant, defaultHomeVariant } from '@/config/home-layouts.config';

interface HomeData {
  bannerSlides: BannerSlide[];
  testimonials: Testimonial[];
  brands: Array<{ id: string; name: string; logo: string }>;
  collections: Array<{
    id: string;
    title: string;
    description: string;
    image: string;
    link: string;
    productCount: number;
  }>;
  videoUrl: string;
  videoPoster: string;
}

const homeData = homeConfigData as HomeData;

export async function getBannerSlides(): Promise<BannerSlide[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return homeData.bannerSlides;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return homeData.testimonials;
}

export async function getBrands(): Promise<Array<{ id: string; name: string; logo: string }>> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return homeData.brands;
}

export async function getCollections(): Promise<
  Array<{
    id: string;
    title: string;
    description: string;
    image: string;
    link: string;
    productCount: number;
  }>
> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return homeData.collections;
}

export async function getVideoConfig(): Promise<{ videoUrl: string; videoPoster: string }> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return {
    videoUrl: homeData.videoUrl,
    videoPoster: homeData.videoPoster,
  };
}

export function getHomeVariant(queryVariant: string | null): HomeLayoutVariant {
  if (isValidVariant(queryVariant)) {
    return queryVariant;
  }
  return defaultHomeVariant;
}

export function getHomeConfig(variant: HomeLayoutVariant) {
  return getLayoutConfig(variant);
}
