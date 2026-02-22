import { NavItem } from '@/types/common';

export const mainNavigation: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    children: [
      { id: 'home-1', label: 'Home Style 1', href: '/?variant=home-1' },
      { id: 'home-2', label: 'Home Style 2', href: '/?variant=home-2' },
      { id: 'home-3', label: 'Home Style 3', href: '/?variant=home-3' },
      { id: 'home-4', label: 'Home Style 4', href: '/?variant=home-4' },
    ],
  },
  {
    id: 'shop',
    label: 'Shop',
    href: '/products',
    children: [
      {
        id: 'living-room',
        label: 'Living Room',
        href: '/products?category=living-room',
        featured: true,
        children: [
          { id: 'sofas', label: 'Sofas', href: '/products?category=sofas' },
          { id: 'chairs', label: 'Chairs', href: '/products?category=chairs' },
          { id: 'tables', label: 'Coffee Tables', href: '/products?category=coffee-tables' },
          { id: 'storage', label: 'Storage', href: '/products?category=living-storage' },
        ],
      },
      {
        id: 'bedroom',
        label: 'Bedroom',
        href: '/products?category=bedroom',
        children: [
          { id: 'beds', label: 'Beds', href: '/products?category=beds' },
          { id: 'dressers', label: 'Dressers', href: '/products?category=dressers' },
          { id: 'nightstands', label: 'Nightstands', href: '/products?category=nightstands' },
          { id: 'wardrobes', label: 'Wardrobes', href: '/products?category=wardrobes' },
        ],
      },
      {
        id: 'dining',
        label: 'Dining',
        href: '/products?category=dining',
        children: [
          { id: 'dining-tables', label: 'Dining Tables', href: '/products?category=dining-tables' },
          { id: 'dining-chairs', label: 'Dining Chairs', href: '/products?category=dining-chairs' },
          { id: 'sideboards', label: 'Sideboards', href: '/products?category=sideboards' },
        ],
      },
      {
        id: 'office',
        label: 'Office',
        href: '/products?category=office',
        children: [
          { id: 'desks', label: 'Desks', href: '/products?category=desks' },
          { id: 'office-chairs', label: 'Office Chairs', href: '/products?category=office-chairs' },
          { id: 'bookcases', label: 'Bookcases', href: '/products?category=bookcases' },
        ],
      },
    ],
  },
  {
    id: 'collections',
    label: 'Collections',
    href: '/collections',
    children: [
      { id: 'new-arrivals', label: 'New Arrivals', href: '/products?filter=new', featured: true },
      { id: 'best-sellers', label: 'Best Sellers', href: '/products?filter=popular' },
      { id: 'sale', label: 'Sale', href: '/products?filter=sale' },
    ],
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '/blog',
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact',
  },
];

export const mobileNavigation: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'shop', label: 'Shop', href: '/products' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];
