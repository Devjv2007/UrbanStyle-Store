import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { getProductsByCategory } from "@/lib/products"
import Link from "next/link"

export function WomenSection() {
  const womenProducts = getProductsByCategory("feminino")

  return (
    <section id="feminino" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold">Coleção Feminina</h2>
          <Link href="/produtos?categoria=feminino">
            <Button variant="outline">Ver mais</Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {womenProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
