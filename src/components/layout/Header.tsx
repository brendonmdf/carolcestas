"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Gift } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import CartButton from "@/components/cart/CartButton";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openDrawer } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = () => setIsOpen(false);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 shadow-[0_4px_30px_rgba(255,94,149,0.1)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F8D7E5] to-[#FF5E95] shadow-md transition-transform duration-300 group-hover:scale-105">
            <Gift className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold leading-tight text-[#333333]">
              Carol Cestas
            </span>
            <span className="block text-xs text-[#FF5E95]">& Encantos</span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#333333] transition-colors duration-300 hover:bg-[#F8D7E5]/60 hover:text-[#FF5E95]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <CartButton />

          <button
            type="button"
            onClick={openDrawer}
            className="hidden rounded-full bg-[#FF5E95] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#e54d84] hover:shadow-lg sm:inline-flex"
          >
            Meu Pedido
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8D7E5]/60 text-[#333333] transition-colors hover:bg-[#F8D7E5] lg:hidden"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 top-[72px] bg-black/20 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-4 right-4 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-white/60 bg-white/95 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col p-4">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-xl px-4 py-3.5 text-base font-medium text-[#333333] transition-colors hover:bg-[#F8D7E5]/50 hover:text-[#FF5E95]"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    handleNavClick();
                    openDrawer();
                  }}
                  className="mt-2 rounded-xl bg-[#FF5E95] px-4 py-3.5 text-center text-base font-semibold text-white"
                >
                  Meu Pedido
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
