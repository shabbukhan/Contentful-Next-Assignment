
"use client";

import { useEffect, useState } from "react";
import styles from "./ProductsApiDemo.module.scss";

export default function ProductsApiDemo() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/products", {
          method: "GET",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Unable to fetch products.");
        }

        setProducts(result.data || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return <p className={styles.message}>Loading products...</p>;
  }

  if (error) {
    return <p className={styles.error}>Error: {error}</p>;
  }

  return (
    <section className={styles.apiDemo}>
      <div className={styles.header}>
        <div>
          <h1>Products API Demo</h1>
          <p>
            Products fetched from Contentful through the Next.js API.
          </p>
        </div>

        <span className={styles.count}>
          {products.length} Products
        </span>
      </div>

      {products.length === 0 ? (
        <p className={styles.message}>No products found.</p>
      ) : (
        <div className={styles.grid}>
          {products.map((product) => (
            <article className={styles.card} key={product.slug}>
              {product.productImage?.url && (
                <img
                  src={product.productImage.url}
                  alt={
                    product.productImage.title ||
                    product.productTitle ||
                    "Product image"
                  }
                />
              )}

              <div className={styles.cardContent}>
                <h2>{product.productTitle}</h2>

                <p>
                  {product.category?.categoryTitle || "Uncategorized"}
                </p>

                <span>Slug: {product.slug}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
