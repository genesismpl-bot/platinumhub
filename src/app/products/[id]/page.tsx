import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { ProductForm } from "../product-form";
import { ImageGallery } from "./image-gallery";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: { orderBy: { createdAt: "desc" } } },
  });
  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Edit Product</h1>
      <ProductForm product={product} />

      <div className="mt-10 border-t border-gray-800 pt-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          Product Images ({product.images.length})
        </h2>
        <ImageGallery productId={product.id} initialImages={product.images} />
      </div>
    </div>
  );
}
