"use client";

import { motion } from "framer-motion";
import { Gift, Heart, Truck, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const benefits = [
  {
    icon: Gift,
    emoji: "🎁",
    title: "Presentes Personalizados",
    description:
      "Cada cesta é montada especialmente para você, com itens selecionados e acabamento impecável.",
  },
  {
    icon: Heart,
    emoji: "❤️",
    title: "Feitos com Carinho",
    description:
      "Todo detalhe é pensado com amor para transmitir emoção e tornar o momento inesquecível.",
  },
  {
    icon: Truck,
    emoji: "🚚",
    title: "Entrega Rápida",
    description:
      "Agilidade e cuidado na entrega para que sua surpresa chegue no momento certo.",
  },
  {
    icon: Sparkles,
    emoji: "✨",
    title: "Qualidade Garantida",
    description:
      "Produtos selecionados e embalagem premium que encantam desde o primeiro olhar.",
  },
];

export default function Benefits() {
  return (
    <AnimatedSection
      id="beneficios"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F3] to-white" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-wider text-[#FF5E95]"
          >
            Por que nos escolher
          </motion.span>
          <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#333333] sm:text-3xl md:text-4xl">
            Experiência premium em cada detalhe
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-[#F8D7E5]/50 bg-white/70 p-6 shadow-[0_4px_24px_rgba(255,94,149,0.06)] backdrop-blur-sm transition-shadow duration-500 hover:shadow-[0_16px_48px_rgba(255,94,149,0.15)]"
            >
              <div className="absolute -right-4 -top-4 text-5xl opacity-10 transition-opacity group-hover:opacity-20">
                {benefit.emoji}
              </div>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F8D7E5] to-[#FF5E95]/30 transition-transform duration-300 group-hover:scale-110">
                <benefit.icon className="h-7 w-7 text-[#FF5E95]" />
              </div>
              <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-semibold text-[#333333]">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
