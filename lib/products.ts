export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  description: string
  category: "feminino" | "masculino"
  images: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  inStock: boolean
  isNew?: boolean
  isPromo?: boolean
  rating: number
  reviewCount: number
  details: string[]
  material: string
}

export const products: Product[] = [
  {
    id: "1",
    name: "Vestido Longo Elegante",
    price: 299.9,
    originalPrice: 449.9,
    description:
      "Vestido longo elegante perfeito para ocasiões especiais. Tecido fluido e caimento impecável que valoriza a silhueta.",
    category: "feminino",
    images: [
      "/elegant-long-dress-woman-fashion.jpg",
      "/elegant-dress-detail-fabric.jpg",
      "/elegant-dress-back-view.png",
      "/elegant-dress-model-wearing.jpg",
    ],
    sizes: ["P", "M", "G", "GG"],
    colors: [
      { name: "Preto", hex: "#000000" },
      { name: "Azul Marinho", hex: "#001f3f" },
      { name: "Vinho", hex: "#722f37" },
    ],
    inStock: true,
    isNew: false,
    isPromo: true,
    rating: 4.8,
    reviewCount: 124,
    details: [
      "Tecido: 95% Poliéster, 5% Elastano",
      "Comprimento: Longo (até os tornozelos)",
      "Modelagem: Ajustada no busto, saia fluida",
      "Fechamento: Zíper lateral invisível",
      "Forro: 100% Poliéster",
    ],
    material: "Tecido premium com alta durabilidade",
  },
  {
    id: "2",
    name: "Blusa Branca Clássica",
    price: 159.9,
    description:
      "Blusa branca clássica em tecido de alta qualidade. Essencial para o guarda-roupa feminino, versátil e atemporal.",
    category: "feminino",
    images: ["/white-classic-blouse-woman.jpg", "/white-blouse-detail-button.jpg", "/white-blouse-side-view.jpg"],
    sizes: ["PP", "P", "M", "G", "GG"],
    colors: [
      { name: "Branco", hex: "#ffffff" },
      { name: "Off White", hex: "#f8f8f0" },
    ],
    inStock: true,
    isNew: true,
    rating: 4.6,
    reviewCount: 89,
    details: [
      "Tecido: 100% Algodão Egípcio",
      "Modelagem: Clássica com leve ajuste",
      "Manga: Longa com punho de botões",
      "Gola: Italiana tradicional",
      "Cuidados: Lavar à máquina em água fria",
    ],
    material: "Algodão egípcio premium",
  },
  {
    id: "3",
    name: "Calça Jeans Skinny",
    price: 249.9,
    description: "Calça jeans skinny com elastano para conforto total. Cintura alta que valoriza a silhueta feminina.",
    category: "feminino",
    images: ["/skinny-jeans-woman-high-waist.jpg", "/skinny-jeans-detail-pocket.jpg", "/skinny-jeans-full-length.jpg"],
    sizes: ["36", "38", "40", "42", "44"],
    colors: [
      { name: "Azul Escuro", hex: "#1e3a5f" },
      { name: "Azul Médio", hex: "#4682b4" },
      { name: "Preto", hex: "#000000" },
    ],
    inStock: true,
    isNew: false,
    rating: 4.7,
    reviewCount: 156,
    details: [
      "Tecido: 98% Algodão, 2% Elastano",
      "Cintura: Alta",
      "Modelagem: Super Skinny",
      "Comprimento: Longo",
      "5 Bolsos funcionais",
    ],
    material: "Denim stretch premium",
  },
  {
    id: "4",
    name: "Camisa Social Slim",
    price: 189.9,
    description: "Camisa social masculina com corte slim fit. Tecido de alta qualidade que não amassa facilmente.",
    category: "masculino",
    images: ["/men-slim-fit-dress-shirt.jpg", "/dress-shirt-detail-collar.jpg", "/dress-shirt-side-view-man.jpg"],
    sizes: ["P", "M", "G", "GG", "XGG"],
    colors: [
      { name: "Branco", hex: "#ffffff" },
      { name: "Azul Claro", hex: "#87ceeb" },
      { name: "Rosa", hex: "#ffb6c1" },
      { name: "Preto", hex: "#000000" },
    ],
    inStock: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 203,
    details: [
      "Tecido: Misto (60% Algodão, 40% Poliéster)",
      "Modelagem: Slim Fit",
      "Gola: Italiana",
      "Manga: Longa com botões de punho",
      "Antiamassado",
    ],
    material: "Tecido misto premium antiamassado",
  },
  {
    id: "5",
    name: "Calça Chino Premium",
    price: 279.9,
    originalPrice: 379.9,
    description: "Calça chino masculina em sarja premium. Versátil para looks casuais e sociais.",
    category: "masculino",
    images: ["/men-chino-pants-casual.jpg", "/chino-pants-detail-fabric.jpg", "/chino-pants-full-view.jpg"],
    sizes: ["38", "40", "42", "44", "46", "48"],
    colors: [
      { name: "Bege", hex: "#d2b48c" },
      { name: "Azul Marinho", hex: "#001f3f" },
      { name: "Caqui", hex: "#8b7355" },
      { name: "Cinza", hex: "#808080" },
    ],
    inStock: true,
    isPromo: true,
    rating: 4.7,
    reviewCount: 178,
    details: [
      "Tecido: 97% Algodão, 3% Elastano",
      "Modelagem: Regular Fit",
      "Fechamento: Zíper e botão",
      "4 Bolsos",
      "Passantes para cinto",
    ],
    material: "Sarja de algodão com elastano",
  },
  {
    id: "6",
    name: "Camiseta Premium",
    price: 99.9,
    description: "Camiseta masculina em algodão premium. Conforto e durabilidade para o dia a dia.",
    category: "masculino",
    images: [
      "/placeholder.svg?height=600&width=500",
      "/placeholder.svg?height=600&width=500",
      "/placeholder.svg?height=600&width=500",
    ],
    sizes: ["P", "M", "G", "GG", "XGG"],
    colors: [
      { name: "Branco", hex: "#ffffff" },
      { name: "Preto", hex: "#000000" },
      { name: "Cinza Mescla", hex: "#a9a9a9" },
      { name: "Azul Marinho", hex: "#001f3f" },
      { name: "Verde Militar", hex: "#4b5320" },
    ],
    inStock: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 312,
    details: [
      "Tecido: 100% Algodão Pima",
      "Gola: Redonda reforçada",
      "Modelagem: Regular",
      "Manga: Curta",
      "Pré-lavado (não encolhe)",
    ],
    material: "Algodão Pima peruano",
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: "feminino" | "masculino"): Product[] {
  return products.filter((p) => p.category === category)
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew)
}

export function getPromoProducts(): Product[] {
  return products.filter((p) => p.isPromo)
}
