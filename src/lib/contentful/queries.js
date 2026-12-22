
export const ALL_PRODUCT_CATEGORIES_QUERY = `
  query GetAllProductCategories {
    productCategoryCollection(limit: 100) {
      items {
        categoryTitle
        slug
        seoTitle
        seoDescription
      }
    }
  }
`;

export const PRODUCT_CATEGORY_QUERY = `
  query GetProductCategory($slug: String!) {
    productCategoryCollection(
      where: { slug: $slug }
      limit: 1
    ) {
      items {
        categoryTitle
        slug
        seoTitle
        seoDescription
      }
    }
  }
`;

export const ALL_PRODUCTS_QUERY = `
  query GetAllProducts {
    productCollection(limit: 100) {
      items {
        productTitle
        slug
        seoTitle
        seoDescription
        productDescription
        productImage {
          url
          title
          width
          height
        }
        category {
          categoryTitle
          slug
        }
      }
    }
  }
`;

export const PRODUCTS_BY_CATEGORY_QUERY = `
  query GetProductsByCategory($categorySlug: String!) {
    productCollection(
      where: { category: { slug: $categorySlug } }
      limit: 100
    ) {
      items {
        productTitle
        slug
        seoTitle
        seoDescription
        productDescription
        productImage {
          url
          title
          width
          height
        }
        category {
          categoryTitle
          slug
        }
      }
    }
  }
`;

export const PRODUCT_DETAIL_QUERY = `
  query GetProductDetail(
    $productSlug: String!
    $categorySlug: String!
  ) {
    productCollection(
      where: {
        slug: $productSlug
        category: { slug: $categorySlug }
      }
      limit: 1
    ) {
      items {
        productTitle
        slug
        seoTitle
        seoDescription
        productDescription
        productImage {
          url
          title
          width
          height
        }
        category {
          categoryTitle
          slug
        }
      }
    }
  }
`;
