import { notFound } from "next/navigation";
import { getProduct, shopifyProductToLocal } from "@/lib/shopify";
import type { Product } from "@/lib/products";
import ProductPageClient from "./ProductPageClient";

export const revalidate = 60;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const shopifyProduct = await getProduct(id);
  if (!shopifyProduct) notFound();

  const product = shopifyProductToLocal(shopifyProduct) as Product & { variantId?: string };

  return <ProductPageClient product={product} variantId={product.variantId} />;
}
