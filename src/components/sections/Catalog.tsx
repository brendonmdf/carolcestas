"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ProductCard from "@/components/ui/ProductCard";
import { products, CATEGORIES, type ProductCategory } from "@/data/products";
import { cn } from "@/lib/utils";

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState<
    ProductCategory | "Todas"
  >("Todas");

  const filteredProducts =
    activeCategory === "Todas"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const filters: (ProductCategory | "Todas")[] = ["Todas", ...CATEGORIES];

  return (
    <AnimatedSection
      id="catalogo"
      className="relative overflow-hidden bg-[#FFF8F3] py-10 sm:py-14"
    >
      <div className="absolute -left-40 top-10 h-60 w-60 rounded-full bg-[#F8D7E5]/40 blur-3xl" />
      <div className="absolute -right-40 bottom-10 h-60 w-60 rounded-full bg-[#FF5E95]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-6 max-w-2xl text-center md:mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5E95] sm:text-sm">
            Nosso Catálogo
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-montserrat)] text-xl font-bold text-[#333333] sm:text-2xl md:text-3xl">
            Cestas para cada ocasião especial
          </h2>
          <p className="mt-2 text-sm text-[#666666]">
            Adicione ao carrinho e envie seu pedido pelo WhatsApp.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-center gap-1.5 sm:mb-8 sm:gap-2">
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full px-3 py-2 text-xs font-medium transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-sm",
                activeCategory === category
                  ? "bg-[#FF5E95] text-white shadow-[0_4px_16px_rgba(255,94,149,0.35)]"
                  : "bg-white/80 text-[#333333] hover:bg-[#F8D7E5]/60 backdrop-blur-sm"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
        >
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <p className="py-12 text-center text-[#666666]">
            Nenhum produto encontrado nesta categoria.
          </p>
        )}
      </div>
    </AnimatedSection>
  );
}
