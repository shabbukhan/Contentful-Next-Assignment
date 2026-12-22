
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import styles from "./ProductList.module.scss";

export default function ProductList({
  products = [],
  categories = [],
  title = "All Products",
}) {
  const [selectedCategories, setSelectedCategories] =
    useState(() => categories.map((category) => category.slug));

  // Handle category selection
  const handleCategoryChange = (slug) => {
    setSelectedCategories((previous) =>
      previous.includes(slug)
        ? previous.filter((item) => item !== slug)
        : [...previous, slug]
    );
  };

  // Filter products based on selected categories
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categorySlug = product.category?.slug;

      return (
        categorySlug &&
        selectedCategories.includes(categorySlug)
      );
    });
  }, [products, selectedCategories]);

  return (
    <div className={styles.productSection}>

      {/* Category Filter */}
      <div className={styles.filterBox}>
        <h2>Filter by Category</h2>

        <div className={styles.categoryList}>
          {categories.map((category) => (
            <label
              key={category.slug}
              className={styles.categoryOption}
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.slug)}
                onChange={() =>
                  handleCategoryChange(category.slug)
                }
              />

              <span>{category.categoryTitle}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Products Heading */}
      <div className={styles.productsHeading}>
        <h2>{title}</h2>

        <span>
          {filteredProducts.length} products
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className={styles.productGrid}>

          {filteredProducts.map((product) => {
            const imageUrl = product.productImage?.url
              ? product.productImage.url.startsWith("//")
                ? `https:${product.productImage.url}`
                : product.productImage.url
              : null;

            return (
              <Link
                href={`/products/${product.category.slug}/${product.slug}`}
                key={product.slug}
                className={styles.productCard}
              >
                <div className={styles.productImage}>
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

                <div className={styles.productInfo}>
                  <span className={styles.productCategory}>
                    {product.category?.categoryTitle}
                  </span>

                  <h3>{product.productTitle}</h3>

                  <p>{product.productDescription}</p>

                  <span className={styles.viewProduct}>
                    View Product →
                  </span>
                </div>
              </Link>
            );
          })}

        </div>
      ) : (
        <div className={styles.emptyState}>
          <h3>No products found</h3>

          <p>
            Please select at least one product category.
          </p>
        </div>
      )}

    </div>
  );
}
