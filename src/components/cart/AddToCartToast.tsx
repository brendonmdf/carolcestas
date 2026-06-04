"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function AddToCartToast() {
  const { toast, dismissToast } = useCart();

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-24 left-4 right-4 z-[60] mx-auto max-w-sm sm:left-auto sm:right-6"
        >
          <div className="flex items-center gap-3 rounded-2xl border border-[#F8D7E5]/60 bg-white/95 px-4 py-3.5 shadow-[0_12px_40px_rgba(255,94,149,0.25)] backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15, delay: 0.1 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5E95] to-[#F8D7E5]"
            >
              <Check className="h-5 w-5 text-white" strokeWidth={3} />
            </motion.div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#333333]">
                Adicionado ao carrinho!
              </p>
              <p className="truncate text-xs text-[#666666]">{toast.productName}</p>
            </div>
            <button
              type="button"
              onClick={dismissToast}
              className="shrink-0 rounded-lg p-1 text-[#999999] transition-colors hover:bg-[#F8D7E5]/50 hover:text-[#333333]"
              aria-label="Fechar notificação"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
