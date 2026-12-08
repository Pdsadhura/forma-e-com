import { BackButton } from "@/components/BackButton";
import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <section>
      <BackButton fallback="/admin/products" />
      <h1 className="mt-2 mb-4 text-2xl font-semibold text-stone-950">New product</h1>
      <ProductForm />
    </section>
  );
}
