"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Palette, Send, HeartHandshake } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const steps = [
  {
    icon: ShoppingBag,
    number: "01",
    title: "Escolha sua Cesta",
    description:
      "Navegue pelo catálogo e encontre o presente ideal.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Personalize seu Pedido",
    description:
      "Selecione os produtos desejados e monte sua escolha.",
  },
  {
    icon: Send,
    number: "03",
    title: "Envie seu Pedido",
    description:
      "Envie sua seleção diretamente para o WhatsApp da loja em apenas um clique.",
  },
  {
    icon: HeartHandshake,
    number: "04",
    title: "Receba Atendimento Personalizado",
    description:
      "A equipe entra em contato para confirmar todos os detalhes.",
  },
];

export default function HowItWorks() {
  return (
    <AnimatedSection
      id="como-funciona"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F3] to-[#F8D7E5]/20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#FF5E95]">
            Como Funciona
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#333333] sm:text-3xl md:text-4xl">
            Simples, rápido e encantador
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-0.5 bg-gradient-to-b from-[#FF5E95] via-[#F8D7E5] to-[#FF5E95] md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                  }`}
                >
                  <div
                    className={`rounded-2xl border border-white/60 bg-white/70 p-6 shadow-[0_4px_24px_rgba(255,94,149,0.08)] backdrop-blur-sm ${
                      index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    } max-w-md`}
                  >
                    <span className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#F8D7E5]">
                      {step.number}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-montserrat)] text-xl font-semibold text-[#333333]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="absolute left-0 hidden md:left-1/2 md:flex md:-translate-x-1/2 md:items-center md:justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF5E95] to-[#F8D7E5] shadow-[0_8px_32px_rgba(255,94,149,0.35)]"
                  >
                    <step.icon className="h-7 w-7 text-white" />
                  </motion.div>
                </div>

                <div className="hidden flex-1 md:block" />

                <div className="mt-4 flex items-center gap-4 md:hidden">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5E95] to-[#F8D7E5]">
                    <step.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
