import { Card } from "@/components/ui/card"

const categories = [
  {
    name: "Camisetas",
    image: "/fashion-t-shirts-hanging-display.jpg",
  },
  {
    name: "Calças",
    image: "/elegant-pants-and-trousers-fashion.jpg",
  },
  {
    name: "Vestidos",
    image: "/beautiful-dresses-fashion-collection.jpg",
  },
  {
    name: "Jaquetas",
    image: "/stylish-jackets-and-coats.jpg",
  },
  {
    name: "Conjuntos",
    image: "/matching-fashion-outfit-sets.jpg",
  },
  {
    name: "Acessórios",
    image: "/fashion-accessories-bags-and-jewelry.jpg",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-center mb-12">Categorias em Destaque</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer overflow-hidden border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-square relative overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-center">{category.name}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
