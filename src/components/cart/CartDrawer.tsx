"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { generateOrderMessage } from "@/lib/cart";
import { getWhatsAppUrl } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { products } from "@/data/products";

export default function CartDrawer() {
  const {
    items,
    totalItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const handleSendOrder = () => {
    if (items.length === 0) return;
    const message = generateOrderMessage(items);
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const getProductImage = (productId: string) => {
    return products.find((p) => p.id === productId)?.image ?? "";
  };

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
            onClick={closeDrawer}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 right-0 top-0 z-[80] flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F8D7E5]/50 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F8D7E5] to-[#FF5E95]/30">
                  <ShoppingBag className="h-5 w-5 text-[#FF5E95]" />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#333333]">
                    Seu Carrinho
                  </h2>
                  <p className="text-xs text-[#666666]">
                    {totalItems} {totalItems === 1 ? "item" : "itens"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8D7E5]/40 text-[#333333] transition-colors hover:bg-[#F8D7E5]"
                aria-label="Fechar carrinho"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col items-center justify-center py-16 text-center"
                >
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#F8D7E5]/40">
                    <ShoppingBag className="h-10 w-10 text-[#FF5E95]/50" />
                  </div>
                  <p className="font-[family-name:var(--font-montserrat)] text-base font-semibold text-[#333333]">
                    Carrinho vazio
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#666666]">
                    Explore o catálogo e adicione cestas para montar seu pedido.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      document
                        .getElementById("catalogo")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 rounded-full bg-[#FF5E95] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e54d84]"
                  >
                    Ver Catálogo
                  </button>
                </motion.div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.li
                        key={item.productId}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-3 rounded-xl border border-[#F8D7E5]/50 bg-[#FFF8F3]/50 p-3"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={getProductImage(item.productId)}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#333333]">
                            {item.name}
                          </p>
                          <p className="text-xs font-medium text-[#FF5E95]">
                            {formatPrice(item.price)}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity - 1
                                  )
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#333333] shadow-sm transition-colors hover:bg-[#F8D7E5]/50"
                                aria-label="Diminuir quantidade"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold text-[#333333]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity + 1
                                  )
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#333333] shadow-sm transition-colors hover:bg-[#F8D7E5]/50"
                                aria-label="Aumentar quantidade"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId)}
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#999999] transition-colors hover:bg-red-50 hover:text-red-500"
                              aria-label="Remover item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-t border-[#F8D7E5]/50 bg-white px-5 py-4"
              >
                <button
                  type="button"
                  onClick={handleSendOrder}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5E95] py-4 text-base font-bold text-white shadow-[0_8px_32px_rgba(255,94,149,0.35)] transition-all hover:bg-[#e54d84] hover:shadow-[0_12px_40px_rgba(255,94,149,0.45)] active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Enviar Pedido
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-3 w-full py-2 text-center text-xs text-[#999999] transition-colors hover:text-[#FF5E95]"
                >
                  Limpar carrinho
                </button>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
