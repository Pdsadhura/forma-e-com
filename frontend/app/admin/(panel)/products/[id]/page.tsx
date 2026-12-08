import { BackButton } from "@/components/BackButton";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <section>
      <BackButton fallback="/admin/products" />
      <h1 className="mt-2 mb-4 text-2xl font-semibold text-stone-950">Edit product</h1>
      <ProductForm id={id} />
    </section>
  );
}
