import { ReactNode } from 'react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  children?: NavItem[];
  featured?: boolean;
  icon?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: 'facebook' | 'twitter' | 'instagram' | 'pinterest' | 'youtube' | 'linkedin';
  url: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  logo: string;
  favicon: string;
  url: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: SocialLink[];
  copyright: string;
}

export interface BannerSlide {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  mobileImage?: string;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  alignment?: 'left' | 'center' | 'right';
  textColor?: 'light' | 'dark';
}

export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  avatar?: string;
  content: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  socialLinks?: SocialLink[];
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  publishedAt?: string;
  modifiedAt?: string;
  author?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface LayoutProps {
  children: ReactNode;
}

export type HomeLayoutVariant = 'home-1' | 'home-2' | 'home-3' | 'home-4';

export type HomeSectionType =
  | 'hero-slider'
  | 'full-banner'
  | 'split-hero'
  | 'video-banner'
  | 'featured-products'
  | 'product-grid'
  | 'product-carousel'
  | 'category-grid'
  | 'featured-collections'
  | 'testimonials'
  | 'newsletter'
  | 'blog-preview'
  | 'brands';

export interface HomeSectionConfig {
  type: HomeSectionType;
  props?: Record<string, unknown>;
}

export interface HomeConfig {
  variant: HomeLayoutVariant;
  sections: HomeSectionConfig[];
}
