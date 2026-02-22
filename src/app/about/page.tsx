import { Metadata } from 'next';
import Image from 'next/image';
import { Button, Grid, Row, Col } from 'rsuite';
import Link from 'next/link';
import Breadcrumb from '@/components/common/Breadcrumb';
import { generateSEO } from '@/components/common/SEO';
import styles from './about.module.scss';

export const metadata: Metadata = generateSEO({
  title: 'About Us',
  description: 'Learn about Furnish - our story, values, and commitment to bringing quality furniture to your home.',
  url: '/about',
});

const teamMembers = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    bio: 'With 15 years in furniture design, Sarah founded Furnish to make quality pieces accessible.',
  },
  {
    id: '2',
    name: 'James Chen',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    bio: 'James brings a minimalist vision to every piece, blending form and function.',
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    role: 'Customer Experience',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    bio: 'Emma ensures every customer journey is smooth and satisfying.',
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Operations Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'David oversees our supply chain, ensuring quality from factory to doorstep.',
  },
];

const values = [
  {
    title: 'Quality Craftsmanship',
    description: 'Every piece is built to last, using premium materials and time-tested techniques.',
    icon: '✨',
  },
  {
    title: 'Sustainable Practices',
    description: 'We prioritize eco-friendly materials and responsible manufacturing processes.',
    icon: '🌱',
  },
  {
    title: 'Timeless Design',
    description: 'Our designs transcend trends, creating pieces you will love for years to come.',
    icon: '💎',
  },
  {
    title: 'Customer First',
    description: 'Your satisfaction is our priority, from browsing to delivery and beyond.',
    icon: '❤️',
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'About Us' }]} />

      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>About Furnish</h1>
            <p>
              We believe that beautiful, well-crafted furniture should be accessible to everyone.
              Founded in 2015, Furnish has grown from a small workshop to a trusted name in modern home furnishing.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.story}>
        <div className="container">
          <Grid fluid>
            <Row gutter={48} className={styles.storyRow}>
              <Col xs={24} lg={12}>
                <div className={styles.storyContent}>
                  <h2>Our Story</h2>
                  <p>
                    Furnish began with a simple idea: create furniture that combines exceptional quality
                    with modern design, all at accessible prices. Our founder, Sarah Mitchell, spent
                    years in the furniture industry before deciding to build something different.
                  </p>
                  <p>
                    Today, we work directly with skilled craftspeople around the world to bring you
                    pieces that are built to last. Each item in our collection is designed in-house
                    and made with sustainably sourced materials.
                  </p>
                  <p>
                    What started in a small Brooklyn workshop has grown into a beloved brand serving
                    customers across the country. But our mission remains the same: to help you create
                    a home you love.
                  </p>
                </div>
              </Col>
              <Col xs={24} lg={12}>
                <div className={styles.storyImage}>
                  <Image
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"
                    alt="Furnish showroom"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </Col>
            </Row>
          </Grid>
        </div>
      </section>

      <section className={styles.values}>
        <div className="container">
          <h2>Our Values</h2>
          <Grid fluid>
            <Row gutter={24}>
              {values.map((value) => (
                <Col key={value.title} xs={24} sm={12} lg={6}>
                  <div className={styles.valueCard}>
                    <span className={styles.valueIcon}>{value.icon}</span>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Grid>
        </div>
      </section>

      <section className={styles.team}>
        <div className="container">
          <h2>Meet Our Team</h2>
          <p className={styles.teamIntro}>
            The passionate people behind Furnish who work tirelessly to bring you the best.
          </p>
          <Grid fluid>
            <Row gutter={24}>
              {teamMembers.map((member) => (
                <Col key={member.id} xs={24} sm={12} lg={6}>
                  <div className={styles.teamCard}>
                    <div className={styles.teamImage}>
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                    <div className={styles.teamInfo}>
                      <h3>{member.name}</h3>
                      <span className={styles.teamRole}>{member.role}</span>
                      <p>{member.bio}</p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Grid>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to Transform Your Space?</h2>
            <p>Explore our collection and find the perfect pieces for your home.</p>
            <Button appearance="primary" size="lg" as={Link} href="/products">
              Shop Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
