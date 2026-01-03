import { Suspense } from "react"
import { ProductsContent } from "@/components/products-content"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ProductsPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="min-h-screen" />}>
        <ProductsContent />
      </Suspense>
      <Footer />
    </>
  )
}
