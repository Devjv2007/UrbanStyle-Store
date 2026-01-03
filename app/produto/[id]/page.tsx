import { notFound } from "next/navigation"
import { getProductById, products } from "@/lib/products"
import { ProductDetailClient } from "@/components/product-detail-client"

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    return {
      title: "Produto não encontrado",
    }
  }

  return {
    title: `${product.name} - UrbanStyle Store`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return <ProductDetailClient product={product} />
}
