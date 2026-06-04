"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addItem, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCart = items.some((i) => i.productId === product.id);
  const cartQuantity =
    items.find((i) => i.productId === product.id)?.quantity ?? 0;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 600);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_16px_rgba(255,94,149,0.06)] transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(255,94,149,0.14)]"
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-[#FF5E95] backdrop-blur-sm md:text-xs">
          {product.category}
        </span>
        {inCart && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-2 top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#FF5E95] px-1.5 text-[10px] font-bold text-white shadow-md"
          >
            {cartQuantity}
          </motion.span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 md:p-4">
        <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-semibold leading-snug text-[#333333] md:text-base">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-[#888888]">
          {product.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-[family-name:var(--font-montserrat)] text-base font-bold text-[#FF5E95] md:text-lg">
            {formatPrice(product.price)}
          </span>
          <motion.button
            type="button"
            onClick={handleAddToCart}
            animate={justAdded ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 0.4 }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all duration-300 active:scale-95 md:px-4 md:text-sm ${
              justAdded
                ? "bg-green-500 text-white"
                : "bg-[#FF5E95] text-white hover:bg-[#e54d84] hover:shadow-md"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
                Adicionado
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Adicionar
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
