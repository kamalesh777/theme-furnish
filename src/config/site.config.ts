import { SiteConfig, FooterSection } from '@/types/common';

export const siteConfig: SiteConfig = {
  name: 'Furnish',
  description: 'Modern minimalist furniture and home decor for contemporary living spaces',
  logo: '/images/logo.svg',
  favicon: '/favicon.ico',
  url: 'https://furnish-store.com',
  email: 'hello@furnish-store.com',
  phone: '+1 (555) 123-4567',
  address: '123 Design Street, New York, NY 10001',
  socialLinks: [
    { platform: 'facebook', url: 'https://facebook.com/furnish' },
    { platform: 'twitter', url: 'https://twitter.com/furnish' },
    { platform: 'instagram', url: 'https://instagram.com/furnish' },
    { platform: 'pinterest', url: 'https://pinterest.com/furnish' },
  ],
  copyright: '© 2024 Furnish. All rights reserved.',
};

export const footerSections: FooterSection[] = [
  {
    title: 'Shop',
    links: [
      { label: 'Living Room', href: '/products?category=living-room' },
      { label: 'Bedroom', href: '/products?category=bedroom' },
      { label: 'Dining', href: '/products?category=dining' },
      { label: 'Office', href: '/products?category=office' },
      { label: 'Outdoor', href: '/products?category=outdoor' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Shipping', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
      { label: 'Track Order', href: '/track-order' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
];

export const currencyConfig = {
  code: 'USD',
  symbol: '$',
  locale: 'en-US',
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat(currencyConfig.locale, {
    style: 'currency',
    currency: currencyConfig.code,
  }).format(price);
};
