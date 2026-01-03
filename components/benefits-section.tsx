import { Truck, Shield, RefreshCw, Headphones } from "lucide-react"
import { Card } from "@/components/ui/card"

const benefits = [
  {
    icon: Truck,
    title: "Entrega Rápida",
    description: "Receba em até 48h em todo o Brasil",
  },
  {
    icon: Shield,
    title: "Pagamento Seguro",
    description: "Suas informações estão protegidas",
  },
  {
    icon: RefreshCw,
    title: "Troca Fácil",
    description: "Primeira troca grátis em 30 dias",
  },
  {
    icon: Headphones,
    title: "Atendimento Humanizado",
    description: "Suporte dedicado para você",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="p-6 text-center space-y-4 border-border">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <benefit.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
