export interface Testimonial {
  id: string;
  text: string;
  author: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    text: "Atendimento maravilhoso e cesta impecável.",
    author: "Mariana S.",
    rating: 5,
  },
  {
    id: "2",
    text: "Minha esposa amou a surpresa.",
    author: "Carlos R.",
    rating: 5,
  },
  {
    id: "3",
    text: "Entrega rápida e muito capricho.",
    author: "Ana Paula M.",
    rating: 5,
  },
  {
    id: "4",
    text: "A cesta mais linda que já vi! Super recomendo.",
    author: "Juliana F.",
    rating: 5,
  },
  {
    id: "5",
    text: "Presenteei minha mãe e ela chorou de emoção.",
    author: "Roberto L.",
    rating: 5,
  },
];
