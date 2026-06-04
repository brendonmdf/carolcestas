export const CART_STORAGE_KEY = "carol-cestas-cart";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export function generateOrderMessage(items: CartItem[]): string {
  const lines = items.map(
    (item) => `• ${item.name} - Quantidade: ${item.quantity}`
  );

  return [
    "Olá, gostaria de solicitar um orçamento para os seguintes produtos:",
    "",
    "🛒 Pedido:",
    "",
    ...lines,
    "",
    "Poderia me informar disponibilidade e prazo de entrega?",
    "",
    "Obrigado.",
  ].join("\n");
}

export function getTotalItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
