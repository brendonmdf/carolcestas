"use client";

import { type ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import AddToCartToast from "@/components/cart/AddToCartToast";

export default function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
      <AddToCartToast />
    </CartProvider>
  );
}
