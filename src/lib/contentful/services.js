
import { cacheLife, cacheTag } from "next/cache";
import { contentfulFetch } from "./client";

import {
  ALL_PRODUCT_CATEGORIES_QUERY,
  PRODUCT_CATEGORY_QUERY,
  ALL_PRODUCTS_QUERY,
  PRODUCTS_BY_CATEGORY_QUERY,
  PRODUCT_DETAIL_QUERY,
} from "./queries";

// Get all product categories
export async function getAllProductCategories() {
  "use cache";

  cacheLife("minutes");
  cacheTag("contentful-categories");

  const data = await contentfulFetch(ALL_PRODUCT_CATEGORIES_QUERY);

  return data.productCategoryCollection.items;
}

// Get a single product category
export async function getProductCategory(slug) {
  "use cache";

  cacheLife("minutes");
  cacheTag("contentful-categories");

  const data = await contentfulFetch(
    PRODUCT_CATEGORY_QUERY,
    { slug }
  );

  return data.productCategoryCollection.items[0] || null;
}

// Get all products
export async function getAllProducts() {
  "use cache";

  cacheLife("minutes");
  cacheTag("contentful-products");

  const data = await contentfulFetch(ALL_PRODUCTS_QUERY);

  return data.productCollection.items;
}

// Get products by category
export async function getProductsByCategory(categorySlug) {
  "use cache";

  cacheLife("minutes");
  cacheTag("contentful-products");

  const data = await contentfulFetch(
    PRODUCTS_BY_CATEGORY_QUERY,
    { categorySlug }
  );

  return data.productCollection.items;
}

// Get product details
export async function getProductDetail(productSlug, categorySlug) {
  "use cache";

  cacheLife("minutes");
  cacheTag("contentful-products");

  const data = await contentfulFetch(
    PRODUCT_DETAIL_QUERY,
    {
      productSlug,
      categorySlug,
    }
  );

  return data.productCollection.items[0] || null;
}
