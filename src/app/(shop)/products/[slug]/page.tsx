import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Grid, Row, Col } from 'rsuite';
import Breadcrumb from '@/components/common/Breadcrumb';
import ProductGallery from '@/components/product/ProductGallery';
import ProductDetails from '@/components/product/ProductDetails';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import { generateSEO, generateProductSchema } from '@/components/common/SEO';
import { getProductBySlug, getRelatedProducts } from '@/services/productService';
import styles from './product.module.scss';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return generateSEO({
    title: product.name,
    description: product.shortDescription,
    keywords: product.tags,
    image: product.images[0]?.url,
    url: `/products/${product.slug}`,
    type: 'product',
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = await getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(
    product.id,
    product.category.slug,
    4
  );

  const productSchema = generateProductSchema({
    name: product.name,
    description: product.shortDescription,
    image: product.images[0]?.url || '',
    price: product.price,
    sku: product.sku,
    inStock: product.inStock,
    rating: product.rating,
    reviewCount: product.reviewCount,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <Breadcrumb
        items={[
          { label: 'Products', href: '/products' },
          { label: product.category.name, href: `/products?category=${product.category.slug}` },
          { label: product.name },
        ]}
      />

      <div className={styles.page}>
        <div className="container">
          <Grid fluid>
            <Row gutter={48}>
              <Col xs={24} lg={12}>
                <div className={styles.gallery}>
                  <ProductGallery images={product.images} productName={product.name} />
                </div>
              </Col>
              <Col xs={24} lg={12}>
                <ProductDetails product={product} />
              </Col>
            </Row>
          </Grid>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <FeaturedProducts
          products={relatedProducts}
          title="Related Products"
          columns={4}
          showViewAll={false}
        />
      )}
    </>
  );
}
