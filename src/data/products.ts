export type ProductCategory =
  | "Café da Manhã"
  | "Românticas"
  | "Datas Especiais"
  | "Personalizadas";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
}

export const CATEGORIES: ProductCategory[] = [
  "Café da Manhã",
  "Românticas",
  "Datas Especiais",
  "Personalizadas",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Cesta Café da Manhã Clássica",
    description:
      "Pães artesanais, geleias premium, suco natural, frutas frescas e café especial. Perfeita para começar o dia com carinho.",
    price: 149.9,
    category: "Café da Manhã",
    image:
      "https://images.unsplash.com/photo-1493777906033-63f579ba0aa4?w=800&q=80",
  },
  {
    id: "2",
    name: "Cesta Café Gourmet",
    description:
      "Seleção premium com croissants, queijos finos, vinho espumante e chocolates belgas. Uma experiência sofisticada.",
    price: 249.9,
    category: "Café da Manhã",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
  },
  {
    id: "3",
    name: "Cesta Romântica Coração",
    description:
      "Rosas vermelhas, chocolates artesanais, pelúcia e cartão personalizado. Ideal para declarar seu amor.",
    price: 189.9,
    category: "Românticas",
    image:
      "https://images.unsplash.com/photo-1518199266791-5375a57590ae?w=800&q=80",
  },
  {
    id: "4",
    name: "Cesta Love Premium",
    description:
      "Arranjo floral, espumante, trufas gourmet e velas aromáticas. Surpreenda quem você ama com elegância.",
    price: 279.9,
    category: "Românticas",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
  },
  {
    id: "5",
    name: "Cesta Dia das Mães",
    description:
      "Flores delicadas, chá premium, biscoitos artesanais e mimo especial. Homenageie quem mais ama.",
    price: 199.9,
    category: "Datas Especiais",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&q=80",
  },
  {
    id: "6",
    name: "Cesta Aniversário Especial",
    description:
      "Balões, doces gourmet, mini bolo e cartão com mensagem. Celebre com muito capricho e alegria.",
    price: 169.9,
    category: "Datas Especiais",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
  },
  {
    id: "7",
    name: "Cesta Personalizada Essência",
    description:
      "Monte do seu jeito! Escolha itens, cores e mensagem. Criamos exatamente como você imagina.",
    price: 129.9,
    category: "Personalizadas",
    image:
      "https://images.unsplash.com/photo-1513884923963-4fef893d2d96?w=800&q=80",
  },
  {
    id: "8",
    name: "Cesta Personalizada Luxo",
    description:
      "Experiência exclusiva com embalagem premium, itens selecionados e acabamento impecável.",
    price: 349.9,
    category: "Personalizadas",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
  },
];
