"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  const testimonial = testimonials[current];

  return (
    <AnimatedSection
      id="depoimentos"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#F8D7E5]/10 via-transparent to-[#F8D7E5]/10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#FF5E95]">
            Depoimentos
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#333333] sm:text-3xl md:text-4xl">
            O que nossos clientes dizem
          </h2>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-[#F8D7E5]/50 bg-white/80 p-8 shadow-[0_8px_40px_rgba(255,94,149,0.1)] backdrop-blur-sm sm:p-12">
            <Quote className="absolute left-6 top-6 h-10 w-10 text-[#F8D7E5] sm:left-10 sm:top-10" />

            <div className="relative min-h-[180px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-[#FF5E95] text-[#FF5E95]"
                      />
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-[#333333] sm:text-xl">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <p className="mt-6 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[#FF5E95]">
                    — {testimonial.author}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8D7E5] bg-white text-[#333333] transition-all hover:bg-[#F8D7E5]/50"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-[#FF5E95]"
                      : "w-2 bg-[#F8D7E5] hover:bg-[#FF5E95]/50"
                  }`}
                  aria-label={`Ir para depoimento ${i + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8D7E5] bg-white text-[#333333] transition-all hover:bg-[#F8D7E5]/50"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
