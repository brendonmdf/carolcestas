export const COMPANY = {
  name: "Carol Cestas & Encantos",
  shortName: "Carol Cestas",
  phone: "(19) 98123-4498",
  whatsappNumber: "5519981234498",
  instagram: "https://www.instagram.com/carol_cestas_encantos/",
  instagramHandle: "@carol_cestas_encantos",
  address: "Av. Santa Bárbara, 1888 - Vila Santa Rosalia",
  city: "Limeira - SP",
  zip: "13480-624",
  fullAddress:
    "Av. Santa Bárbara, 1888 - Vila Santa Rosalia, Limeira - SP, 13480-624",
} as const;

export const COLORS = {
  roseLight: "#F8D7E5",
  roseAccent: "#FF5E95",
  white: "#FFFFFF",
  cream: "#FFF8F3",
  darkGray: "#333333",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "#inicio", label: "Início" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#galeria", label: "Galeria" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#depoimentos", label: "Depoimentos" },
] as const;
