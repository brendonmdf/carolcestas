"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface CartButtonProps {
  className?: string;
}

export default function CartButton({ className = "" }: CartButtonProps) {
  const { totalItems, isHydrated, openDrawer } = useCart();

  return (
    <motion.button
      type="button"
      onClick={openDrawer}
      whileTap={{ scale: 0.92 }}
      className={`relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8D7E5]/60 text-[#333333] transition-colors hover:bg-[#F8D7E5] ${className}`}
      aria-label={`Abrir carrinho${totalItems > 0 ? `, ${totalItems} itens` : ""}`}
    >
      <ShoppingBag className="h-5 w-5" />
      {isHydrated && totalItems > 0 && (
        <motion.span
          key={totalItems}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 15 }}
          className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF5E95] px-1 text-[10px] font-bold text-white shadow-md"
        >
          {totalItems > 99 ? "99+" : totalItems}
        </motion.span>
      )}
    </motion.button>
  );
}
