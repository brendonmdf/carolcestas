"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8F3]"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F8D7E5] to-[#FF5E95] shadow-lg"
      >
        <Gift className="h-10 w-10 text-white" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-[family-name:var(--font-montserrat)] text-lg font-semibold text-[#333333]"
      >
        Carol Cestas & Encantos
      </motion.p>
      <motion.div
        className="mt-4 h-1 w-32 overflow-hidden rounded-full bg-[#F8D7E5]"
      >
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF5E95] to-transparent"
        />
      </motion.div>
    </motion.div>
  );
}
