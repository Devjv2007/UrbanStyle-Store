import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      <div className="absolute inset-0">
        <img src="/modern-fashion-store-interior-with-elegant-clothin.jpg" alt="Hero Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-6 text-background animate-fade-in">
          <h2 className="font-serif text-5xl md:text-7xl font-bold leading-tight text-balance">
            Estilo que acompanha você
          </h2>
          <p className="text-lg md:text-xl text-background/90 leading-relaxed">
            Moda feminina e masculina com as últimas tendências
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="text-base">
              Comprar Feminino
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base bg-background/10 backdrop-blur border-background text-background hover:bg-background hover:text-foreground"
            >
              Comprar Masculino
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
