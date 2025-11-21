"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
}

export function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ 
        once: true,    // Animuj tylko raz (nie znika jak przewijasz w górę)
        margin: "0px", // Margines 0 - reaguj na krawędzi ekranu
        amount: 0      // Odpal jak tylko 0% elementu wejdzie (czyli natychmiast)
      }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}