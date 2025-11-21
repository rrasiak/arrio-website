"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button"; // Upewnij się, że ten import jest poprawny

export function FAQ() { // <--- MUSI BYĆ export function FAQ
  const t = useTranslations("FAQ");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const questionKeys = ["q1", "q2", "q3", "q4", "q5"];

  return (
    <section className="py-24 bg-background relative" id="faq">
      <div className="container px-4 mx-auto max-w-3xl">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">
            {t("title")}
          </h2>
          <p className="text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="space-y-4">
          {questionKeys.map((key, index) => (
            <div 
              key={key} 
              className="rounded-xl border border-border bg-card overflow-hidden transition-all hover:border-primary/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full p-5 text-left"
              >
                <span className="font-medium text-lg pr-8 text-foreground">
                  {t(`${key}.q`)}
                </span>
                {openIndex === index ? (
                  <Minus className="h-5 w-5 text-primary shrink-0" />
                ) : (
                  <Plus className="h-5 w-5 text-muted-foreground shrink-0" />
                )}
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 text-muted-foreground leading-relaxed border-t border-border/40 pt-4">
                      {t(`${key}.a`)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
           {/* Teraz ten variant="outline" zadziała, bo naprawiliśmy Button.tsx */}
           <Button variant="outline" className="bg-background hover:bg-secondary text-foreground border-input">
            {t("cta")}
           </Button>
        </div>

      </div>
    </section>
  );
}