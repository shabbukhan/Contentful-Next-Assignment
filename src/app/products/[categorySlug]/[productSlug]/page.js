
// src/app/products/[categorySlug]/[productSlug]/page.js


import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getProductDetail } from "@/lib/contentful/services";

import styles from "./page.module.scss";

// Generate SEO metadata
export async function generateMetadata({ params }) {
  const { categorySlug, productSlug } = await params;

  const product = await getProductDetail(
    productSlug,
    categorySlug
  );

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.seoTitle || product.productTitle,
    description:
      product.seoDescription ||
      product.productDescription ||
      "",
  };
}

// Loading fallback
function ProductDetailFallback() {
  return (
    <section className={`container ${styles.productDetail}`}>
      <p>Loading product details...</p>
    </section>
  );
}

// Main page component
export default function ProductDetailPage({ params }) {
  return (
    <Suspense fallback={<ProductDetailFallback />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

// Async component: route params and product data are accessed here
async function ProductDetailContent({ params }) {
  const { categorySlug, productSlug } = await params;

  const product = await getProductDetail(
    productSlug,
    categorySlug
  );

  if (!product) {
    notFound();
  }

  const imageUrl = product.productImage?.url
    ? product.productImage.url.startsWith("//")
      ? `https:${product.productImage.url}`
      : product.productImage.url
    : null;

  return (
    <section className={`container ${styles.productDetail}`}>

      {/* Breadcrumb */}
      <nav className={styles.breadcrumb}>
        <Link href="/">Home</Link>

        <span>/</span>

        <Link href="/products">Products</Link>

        <span>/</span>

        <span>{product.category?.categoryTitle}</span>

        <span>/</span>

        <span>{product.productTitle}</span>
      </nav>

      {/* Product Information */}
      <div className={styles.productLayout}>

        {/* Product Image */}
        <div className={styles.imageWrapper}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={
                product.productImage?.title ||
                product.productTitle
              }
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              No Image Available
            </div>
          )}
        </div>

        {/* Product Content */}
        <div className={styles.productContent}>

          <span className={styles.category}>
            {product.category?.categoryTitle}
          </span>

          <h1>{product.productTitle}</h1>

          <p className={styles.description}>
            {product.productDescription}
          </p>

          <div className={styles.actions}>
            <Link href="/products" className={styles.backButton}>
              ← Back to Products
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
