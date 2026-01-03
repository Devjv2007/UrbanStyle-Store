"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Package, Truck, CheckCircle } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"

export default function OrdersPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("urbanstyle_orders") || "[]")
    setOrders(storedOrders.reverse())
  }, [])

  if (isLoading || !user) {
    return null
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "confirmed":
        return { label: "Confirmado", icon: CheckCircle, color: "text-green-600" }
      case "shipped":
        return { label: "Enviado", icon: Truck, color: "text-blue-600" }
      case "delivered":
        return { label: "Entregue", icon: Package, color: "text-purple-600" }
      default:
        return { label: "Processando", icon: Package, color: "text-yellow-600" }
    }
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

            <h1 className="font-serif text-3xl md:text-4xl mb-8">Meus Pedidos</h1>

            {orders.length === 0 ? (
              <Card className="p-12 text-center">
                <Package className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-lg mb-2">Você ainda não fez nenhum pedido</p>
                <p className="text-muted-foreground mb-6">Comece a explorar nossos produtos!</p>
                <Button asChild>
                  <Link href="/produtos">Explorar Produtos</Link>
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const statusInfo = getStatusInfo(order.status)
                  const StatusIcon = statusInfo.icon

                  return (
                    <Card key={order.id} className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">Pedido #{order.id}</h3>
                            <div className={`flex items-center gap-1 ${statusInfo.color}`}>
                              <StatusIcon className="h-4 w-4" />
                              <span className="text-sm font-medium">{statusInfo.label}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Realizado em {new Date(order.date).toLocaleDateString("pt-BR", { dateStyle: "long" })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">R$ {order.total.toFixed(2)}</p>
                        </div>
                      </div>

                      <Separator className="my-4" />

                      <div className="space-y-3">
                        <h4 className="font-medium text-sm">Itens do Pedido</h4>
                        {order.items.map((item: any, index: number) => (
                          <div key={index} className="flex gap-4">
                            <div className="h-20 w-20 flex-shrink-0 rounded-md overflow-hidden bg-neutral">
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-muted-foreground mt-1">
                                {item.size} • {item.color} • Qtd: {item.quantity}
                              </p>
                              <p className="text-sm font-semibold mt-1">R$ {(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Separator className="my-4" />

                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <h4 className="font-medium mb-2">Endereço de Entrega</h4>
                          <p className="text-muted-foreground">
                            {order.shipping.address}, {order.shipping.number}
                            {order.shipping.complement && `, ${order.shipping.complement}`}
                            <br />
                            {order.shipping.neighborhood} - {order.shipping.city}/{order.shipping.state}
                            <br />
                            CEP: {order.shipping.cep}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Forma de Pagamento</h4>
                          <p className="text-muted-foreground capitalize">
                            {order.paymentMethod === "credit"
                              ? "Cartão de Crédito"
                              : order.paymentMethod === "debit"
                                ? "Cartão de Débito"
                                : "PIX"}
                          </p>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
