'use client';

import Link from 'next/link';
import { Input, InputGroup, Button, Grid, Row, Col } from 'rsuite';
import { siteConfig, footerSections } from '@/config/site.config';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.mainFooter}>
        <div className="container">
          <Grid fluid>
            <Row gutter={24}>
              {/* Brand Column */}
              <Col xs={24} md={12} lg={6}>
                <div className={styles.brandColumn}>
                  <Link href="/" className={styles.logo}>
                    {siteConfig.name}
                  </Link>
                  <p className={styles.description}>{siteConfig.description}</p>
                  <div className={styles.socialLinks}>
                    {siteConfig.socialLinks.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label={social.platform}
                      >
                        <SocialIcon platform={social.platform} />
                      </a>
                    ))}
                  </div>
                </div>
              </Col>

              {/* Link Columns */}
              {footerSections.map((section) => (
                <Col key={section.title} xs={12} md={6} lg={3}>
                  <div className={styles.linkColumn}>
                    <h4 className={styles.columnTitle}>{section.title}</h4>
                    <ul className={styles.linkList}>
                      {section.links.map((link) => (
                        <li key={link.label}>
                          <Link href={link.href} className={styles.footerLink}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Col>
              ))}

              {/* Newsletter Column */}
              <Col xs={24} md={12} lg={6}>
                <div className={styles.newsletterColumn}>
                  <h4 className={styles.columnTitle}>Stay Updated</h4>
                  <p className={styles.newsletterText}>
                    Subscribe to our newsletter for the latest updates and exclusive offers.
                  </p>
                  <form className={styles.newsletterForm}>
                    <InputGroup inside>
                      <Input placeholder="Enter your email" />
                      <InputGroup.Button>
                        <ArrowIcon />
                      </InputGroup.Button>
                    </InputGroup>
                  </form>
                </div>
              </Col>
            </Row>
          </Grid>
        </div>
      </div>

      <div className={styles.bottomFooter}>
        <div className="container">
          <div className={styles.bottomContent}>
            <p className={styles.copyright}>{siteConfig.copyright}</p>
            <div className={styles.paymentMethods}>
              <PaymentIcon type="visa" />
              <PaymentIcon type="mastercard" />
              <PaymentIcon type="amex" />
              <PaymentIcon type="paypal" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case 'facebook':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.15 9.42 7.6 11.18-.1-.94-.2-2.39.04-3.42.22-.94 1.4-5.93 1.4-5.93s-.36-.72-.36-1.77c0-1.66.96-2.9 2.16-2.9 1.02 0 1.51.77 1.51 1.68 0 1.03-.65 2.56-.99 3.98-.28 1.19.6 2.16 1.77 2.16 2.13 0 3.76-2.24 3.76-5.49 0-2.87-2.06-4.87-5-4.87-3.41 0-5.41 2.56-5.41 5.2 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34-.09.37-.29 1.17-.33 1.34-.05.21-.18.26-.41.16-1.52-.71-2.47-2.93-2.47-4.72 0-3.84 2.79-7.36 8.05-7.36 4.23 0 7.51 3.01 7.51 7.03 0 4.2-2.65 7.58-6.32 7.58-1.23 0-2.39-.64-2.79-1.4l-.76 2.89c-.27 1.07-1.01 2.41-1.51 3.23 1.14.35 2.34.54 3.58.54 6.63 0 12-5.37 12-12S18.63 0 12 0z" />
        </svg>
      );
    default:
      return null;
  }
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function PaymentIcon({ type }: { type: string }) {
  return (
    <div className={styles.paymentIcon}>
      <span>{type.toUpperCase()}</span>
    </div>
  );
}
