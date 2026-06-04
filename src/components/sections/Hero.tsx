"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

const floatingElements = [
  { emoji: "🎁", top: "15%", left: "8%", delay: 0, size: "text-3xl" },
  { emoji: "💝", top: "25%", right: "10%", delay: 0.5, size: "text-2xl" },
  { emoji: "✨", top: "60%", left: "5%", delay: 1, size: "text-xl" },
  { emoji: "🌸", top: "70%", right: "8%", delay: 1.5, size: "text-2xl" },
  { emoji: "❤️", top: "40%", right: "15%", delay: 0.8, size: "text-xl" },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-[70dvh] items-center overflow-hidden bg-[#FFF8F3] md:min-h-[80dvh]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8D7E5]/40 via-[#FFF8F3] to-[#F8D7E5]/20" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FF5E95]/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#F8D7E5]/60 blur-3xl" />

      {floatingElements.map((el, i) => (
        <motion.span
          key={i}
          className={`absolute hidden select-none sm:block ${el.size}`}
          style={{
            top: el.top,
            left: el.left,
            right: el.right,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut",
          }}
        >
          {el.emoji}
        </motion.span>
      ))}

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F8D7E5] bg-white/60 px-4 py-2 text-sm font-medium text-[#FF5E95] backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4" />
            Presentes feitos com amor em Limeira - SP
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[family-name:var(--font-montserrat)] text-3xl font-bold leading-tight tracking-tight text-[#333333] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Cestas que transformam{" "}
            <span className="bg-gradient-to-r from-[#FF5E95] to-[#F8D7E5] bg-clip-text text-transparent">
              momentos
            </span>{" "}
            em memórias inesquecíveis
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#666666] sm:text-lg md:text-xl"
          >
            Presentes personalizados para surpreender quem você ama.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#catalogo"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5E95] px-8 py-4 text-base font-semibold text-white shadow-[0_8px_32px_rgba(255,94,149,0.35)] transition-all duration-300 hover:bg-[#e54d84] hover:shadow-[0_12px_40px_rgba(255,94,149,0.45)] active:scale-[0.98] sm:w-auto"
            >
              Ver Catálogo
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={getWhatsAppUrl("Olá! Gostaria de fazer um pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#FF5E95] bg-white/60 px-8 py-4 text-base font-semibold text-[#FF5E95] backdrop-blur-sm transition-all duration-300 hover:bg-[#F8D7E5]/50 active:scale-[0.98] sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="h-6 w-6 text-[#FF5E95]/60" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
