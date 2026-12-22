
import ProductsApiDemo from "@/components/products/ProductsApiDemo/ProductsApiDemo";

export const metadata = {
  title: "Products API Demo",
  description: "React client-side data fetching through the Next.js API.",
};

export default function ApiDemoPage() {
  return (
    <main className="container">
      <ProductsApiDemo />
    </main>
  );
}
