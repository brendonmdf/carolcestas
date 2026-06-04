"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import InstagramIcon from "@/components/ui/InstagramIcon";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { galleryImages } from "@/data/gallery";
import { COMPANY } from "@/lib/constants";

export default function InstagramGallery() {
  return (
    <AnimatedSection
      id="galeria"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#FF5E95]">
            Galeria
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#333333] sm:text-3xl md:text-4xl">
            Inspire-se com nossas criações
          </h2>
          <p className="mt-4 text-[#666666]">
            Acompanhe nosso trabalho e veja a dedicação em cada detalhe.
          </p>
        </div>

        <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 lg:gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl lg:mb-4"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF5E95]/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <a
            href={COMPANY.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FF5E95] to-[#F8D7E5] px-8 py-4 text-base font-semibold text-white shadow-[0_8px_32px_rgba(255,94,149,0.3)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(255,94,149,0.4)] active:scale-[0.98]"
          >
            <InstagramIcon className="h-5 w-5" />
            Ver mais no Instagram
          </a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
