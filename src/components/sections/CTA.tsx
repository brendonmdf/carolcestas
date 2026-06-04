"use client";

import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { getWhatsAppUrl } from "@/lib/constants";

export default function CTA() {
  return (
    <AnimatedSection className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF5E95] via-[#FF5E95]/90 to-[#F8D7E5]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-10 top-10 text-4xl opacity-30"
      >
        🎁
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-10 right-10 text-4xl opacity-30"
      >
        💝
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Sparkles className="mx-auto mb-6 h-10 w-10 text-white/80" />
          <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Pronto para surpreender alguém especial?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/90 sm:text-lg">
            Faça seu pedido agora e transforme um momento comum em uma memória
            inesquecível.
          </p>
          <motion.a
            href={getWhatsAppUrl(
              "Olá! Gostaria de fazer um pedido de uma cesta especial."
            )}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-10 py-5 text-lg font-bold text-[#FF5E95] shadow-[0_12px_48px_rgba(0,0,0,0.2)] transition-shadow hover:shadow-[0_16px_56px_rgba(0,0,0,0.25)]"
          >
            <MessageCircle className="h-6 w-6" />
            Fazer Pedido Agora
          </motion.a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
