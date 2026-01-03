"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { User, Package, Heart, Settings, LogOut, ShoppingBag } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"

export default function AccountPage() {
  const { user, logout, isLoading } = useAuth()
  const { itemCount } = useCart()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return null
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const orders = JSON.parse(localStorage.getItem("urbanstyle_orders") || "[]")
  const userOrders = orders.length

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-serif text-3xl md:text-4xl mb-8">Minha Conta</h1>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Sidebar */}
              <aside className="md:col-span-1">
                <Card className="p-6 space-y-6">
                  <div className="text-center">
                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <User className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="font-semibold text-lg">{user.name}</h2>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>

                  <Separator />

                  <nav className="space-y-2">
                    <Link href="/conta">
                      <Button variant="ghost" className="w-full justify-start bg-muted">
                        <User className="mr-2 h-4 w-4" />
                        Visão Geral
                      </Button>
                    </Link>
                    <Link href="/conta/pedidos">
                      <Button variant="ghost" className="w-full justify-start">
                        <Package className="mr-2 h-4 w-4" />
                        Meus Pedidos
                      </Button>
                    </Link>
                    <Link href="/conta/favoritos">
                      <Button variant="ghost" className="w-full justify-start">
                        <Heart className="mr-2 h-4 w-4" />
                        Favoritos
                      </Button>
                    </Link>
                    <Link href="/conta/configuracoes">
                      <Button variant="ghost" className="w-full justify-start">
                        <Settings className="mr-2 h-4 w-4" />
                        Configurações
                      </Button>
                    </Link>
                  </nav>

                  <Separator />

                  <Button variant="ghost" className="w-full justify-start text-destructive" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                  </Button>
                </Card>
              </aside>

              {/* Main Content */}
              <div className="md:col-span-2 space-y-6">
                {/* Stats Cards */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Package className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{userOrders}</p>
                        <p className="text-sm text-muted-foreground">Pedidos</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <ShoppingBag className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{itemCount}</p>
                        <p className="text-sm text-muted-foreground">No Carrinho</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Heart className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">0</p>
                        <p className="text-sm text-muted-foreground">Favoritos</p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Recent Orders */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Pedidos Recentes</h2>
                    <Link href="/conta/pedidos">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Ver Todos
                      </Button>
                    </Link>
                  </div>

                  {userOrders === 0 ? (
                    <div className="text-center py-12">
                      <Package className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">Você ainda não fez nenhum pedido</p>
                      <Button asChild>
                        <Link href="/produtos">Explorar Produtos</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.slice(0, 3).map((order: any) => (
                        <div key={order.id} className="border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-medium">Pedido #{order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.date).toLocaleDateString("pt-BR")}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">R$ {order.total.toFixed(2)}</p>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                {order.status === "confirmed" ? "Confirmado" : order.status}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {order.items.length} {order.items.length === 1 ? "item" : "itens"}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>

                {/* Quick Actions */}
                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Ações Rápidas</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Button variant="outline" className="bg-transparent h-auto py-4 flex-col gap-2" asChild>
                      <Link href="/produtos">
                        <ShoppingBag className="h-6 w-6" />
                        <span>Explorar Produtos</span>
                      </Link>
                    </Button>
                    <Button variant="outline" className="bg-transparent h-auto py-4 flex-col gap-2" asChild>
                      <Link href="/conta/pedidos">
                        <Package className="h-6 w-6" />
                        <span>Meus Pedidos</span>
                      </Link>
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
