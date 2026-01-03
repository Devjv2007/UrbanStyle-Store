import { Button } from "@/components/ui/button"

export function PromoBanner() {
  return (
    <section id="promocoes" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
          <img src="/placeholder.svg?height=400&width=1920" alt="Promoção" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-6 text-primary-foreground px-4">
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-balance">Até 40% OFF nas novas coleções</h2>
              <p className="text-lg md:text-xl max-w-2xl mx-auto">
                Aproveite descontos exclusivos em peças selecionadas
              </p>
              <Button size="lg" variant="outline" className="bg-background text-foreground hover:bg-background/90">
                Aproveitar Agora
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
