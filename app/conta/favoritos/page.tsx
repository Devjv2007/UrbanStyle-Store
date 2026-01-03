"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"

export default function FavoritesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return null
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Link href="/conta">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar
              </Button>
            </Link>

            <h1 className="font-serif text-3xl md:text-4xl mb-8">Meus Favoritos</h1>

            <Card className="p-12 text-center">
              <Heart className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-lg mb-2">Você ainda não tem favoritos</p>
              <p className="text-muted-foreground mb-6">Adicione produtos aos favoritos para vê-los aqui!</p>
              <Button asChild>
                <Link href="/produtos">Explorar Produtos</Link>
              </Button>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
