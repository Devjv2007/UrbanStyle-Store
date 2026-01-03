import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria Silva",
    comment: "Qualidade excepcional! As roupas são perfeitas e o atendimento é maravilhoso. Super recomendo!",
    rating: 5,
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "João Santos",
    comment: "Comprei um blazer e fiquei impressionado com o caimento. Virou minha loja favorita!",
    rating: 5,
    image: "/placeholder.svg?height=100&width=100",
  },
  {
    name: "Ana Costa",
    comment: "Moda de qualidade com preços justos. A entrega foi super rápida e as peças são lindas!",
    rating: 5,
    image: "/placeholder.svg?height=100&width=100",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-center mb-12">O Que Nossos Clientes Dizem</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6 space-y-4 border-border">
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm leading-relaxed italic">"{testimonial.comment}"</p>
              <div className="flex items-center gap-3 pt-2">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">Cliente Verificado</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
