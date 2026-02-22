'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Drawer, Badge, Dropdown, Nav, IconButton } from 'rsuite';
import { siteConfig } from '@/config/site.config';
import { mainNavigation, mobileNavigation } from '@/config/navigation.config';
import { useCart } from '@/hooks/useCart';
import styles from './Header.module.scss';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.topBar}>
          <div className="container">
            <p>Free shipping on orders over $100 | 30-day returns</p>
          </div>
        </div>

        <div className={styles.mainHeader}>
          <div className="container">
            <div className={styles.headerContent}>
              <button
                className={styles.menuToggle}
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>

              <Link href="/" className={styles.logo}>
                {siteConfig.name}
              </Link>

              <nav className={styles.mainNav}>
                {mainNavigation.map((item) => (
                  <div key={item.id} className={styles.navItem}>
                    {item.children ? (
                      <Dropdown
                        title={item.label}
                        placement="bottomStart"
                        trigger="hover"
                        className={styles.dropdown}
                      >
                        {item.children.map((child) => (
                          <Dropdown.Item
                            key={child.id}
                            as={Link}
                            href={child.href}
                            className={styles.dropdownItem}
                          >
                            {child.label}
                          </Dropdown.Item>
                        ))}
                      </Dropdown>
                    ) : (
                      <Link
                        href={item.href}
                        className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              <div className={styles.headerActions}>
                <button
                  className={styles.actionBtn}
                  onClick={() => setIsSearchOpen(true)}
                  aria-label="Search"
                >
                  <SearchIcon />
                </button>

                <Link href="/login" className={styles.actionBtn} aria-label="Account">
                  <UserIcon />
                </Link>

                <Link href="/cart" className={styles.actionBtn} aria-label="Cart">
                  <Badge content={itemCount > 0 ? itemCount : null}>
                    <CartIcon />
                  </Badge>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <Drawer
        open={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        placement="left"
        size="xs"
      >
        <Drawer.Header>
          <Drawer.Title>{siteConfig.name}</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <Nav vertical className={styles.mobileNav}>
            {mobileNavigation.map((item) => (
              <Nav.Item
                key={item.id}
                as={Link}
                href={item.href}
                active={pathname === item.href}
              >
                {item.label}
              </Nav.Item>
            ))}
          </Nav>
        </Drawer.Body>
      </Drawer>

      {/* Search Modal */}
      <Drawer
        open={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        placement="top"
        size="xs"
      >
        <Drawer.Body className={styles.searchDrawer}>
          <div className="container">
            <form className={styles.searchForm}>
              <input
                type="search"
                placeholder="Search products..."
                className={styles.searchInput}
                autoFocus
              />
              <button type="submit" className={styles.searchSubmit}>
                <SearchIcon />
              </button>
            </form>
          </div>
        </Drawer.Body>
      </Drawer>
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
