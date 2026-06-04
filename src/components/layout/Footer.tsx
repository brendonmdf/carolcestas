"use client";

import { motion } from "framer-motion";
import { Gift, MapPin, Phone } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { COMPANY } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#333333] text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF5E95]/10 via-transparent to-[#F8D7E5]/5" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F8D7E5] to-[#FF5E95]">
                <Gift className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-montserrat)] text-lg font-bold">
                  {COMPANY.name}
                </p>
                <p className="text-sm text-[#F8D7E5]">
                  Presentes com amor e carinho
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-300">
              Transformamos momentos em memórias inesquecíveis com cestas
              personalizadas feitas com muito capricho e dedicação.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-4 font-[family-name:var(--font-montserrat)] text-sm font-semibold uppercase tracking-wider text-[#F8D7E5]">
              Contato
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:+${COMPANY.whatsappNumber}`}
                  className="flex items-start gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5E95]" />
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5E95]" />
                <span>
                  {COMPANY.address}
                  <br />
                  {COMPANY.city}, {COMPANY.zip}
                </span>
              </li>
              <li>
                <a
                  href={COMPANY.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#FF5E95]" />
                  {COMPANY.instagramHandle}
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-4 font-[family-name:var(--font-montserrat)] text-sm font-semibold uppercase tracking-wider text-[#F8D7E5]">
              Navegação
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {[
                { href: "#inicio", label: "Início" },
                { href: "#catalogo", label: "Catálogo" },
                { href: "#galeria", label: "Galeria" },
                { href: "#depoimentos", label: "Depoimentos" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 transition-colors hover:text-[#FF5E95]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {currentYear} {COMPANY.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
