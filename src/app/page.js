
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="container" style={{ paddingBlock: "80px" }}>
      <h1>Welcome to Contentful Products</h1>

      <p style={{ marginTop: "15px" }}>
        Explore our products and find what you are looking for.
      </p>

      <Link
        href="/products"
        style={{
          display: "inline-block",
          marginTop: "25px",
          padding: "12px 24px",
          background: "#2785bd",
          color: "#fff",
          borderRadius: "5px",
        }}
      >
        Explore Products
      </Link>
    </section>
  );
}
