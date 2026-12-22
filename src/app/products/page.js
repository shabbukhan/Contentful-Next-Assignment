
import {
  getAllProducts,
  getAllProductCategories,
} from "@/lib/contentful/services";

import ProductList from "@/components/products/ProductList/ProductList";

import styles from "./page.module.scss";

export const metadata = {
  title: "Our Products",
  description:
    "Explore our products and find what you are looking for.",
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getAllProducts(),
    getAllProductCategories(),
  ]);

  return (
    <section className={`container ${styles.productsPage}`}>
      <div className={styles.pageHeader}>
        <h1>Our Products</h1>

        <p>
          Explore our products and find what you are looking for.
        </p>
      </div>

      <ProductList
        products={products}
        categories={categories}
      />
    </section>
  );
}
