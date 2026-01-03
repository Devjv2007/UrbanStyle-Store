"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300">
      <Link href={`/produto/${product.id}`}>
        <div className="aspect-[3/4] relative overflow-hidden bg-muted">
          <img
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && <Badge variant="secondary">Novo</Badge>}
            {product.isPromo && <Badge className="bg-destructive text-destructive-foreground">Promoção</Badge>}
          </div>
        </div>

        <div className="p-4 space-y-2">
          <h3 className="font-medium text-sm md:text-base line-clamp-2">{product.name}</h3>

          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 md:h-4 md:w-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "fill-muted text-muted"}`}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({product.reviewCount})</span>
          </div>

          <div className="flex items-center gap-2">
            <p className="font-semibold text-lg md:text-xl">R$ {product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">R$ {product.originalPrice.toFixed(2)}</p>
            )}
          </div>
        </div>
      </Link>
    </Card>
  )
}
