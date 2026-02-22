'use client';

import Link from 'next/link';
import { Breadcrumb as RSBreadcrumb } from 'rsuite';
import { BreadcrumbItem } from '@/types/common';
import styles from './Breadcrumb.module.scss';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className={styles.breadcrumbWrapper}>
      <div className="container">
        <RSBreadcrumb separator={<ChevronIcon />} className={styles.breadcrumb}>
          <RSBreadcrumb.Item as={Link} href="/">
            Home
          </RSBreadcrumb.Item>
          {items.map((item, index) => (
            <RSBreadcrumb.Item
              key={index}
              as={item.href ? Link : 'span'}
              href={item.href}
              active={!item.href}
            >
              {item.label}
            </RSBreadcrumb.Item>
          ))}
        </RSBreadcrumb>
      </div>
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
