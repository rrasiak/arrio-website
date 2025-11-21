"use client";

import { Truck, Map, Clock, FileInput, Warehouse, Calculator } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const CARD_ICONS = {
  c1: Map,
  c2: FileInput,
  c3: Truck,
  c4: Warehouse,
  c5: Calculator,
  c6: Clock
};

export function Roadmap() {
  const t = useTranslations("Roadmap");
  const cards = ["c1", "c2", "c3", "c4", "c5", "c6"];

  return (
    <section 
      className="py-24 relative overflow-hidden transition-colors duration-300 bg-slate-50 dark:bg-black" 
      id="roadmap"
    >
      
      {/* Tło dekoracyjne (Siatka) - dopasowane do trybu */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 dark:opacity-10 pointer-events-none" />
      
      {/* Glow (Poświata) */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container px-4 mx-auto max-w-6xl relative z-10">
        
        {/* NAGŁÓWEK */}
        <div className="flex flex-col items-center text-center mb-20">
          
          {/* Badge */}
          <span className="inline-block py-1 px-3 rounded-full border border-blue-200 bg-blue-50 text-blue-600 dark:border-white/20 dark:bg-white/5 dark:text-blue-400 text-xs font-mono uppercase tracking-widest mb-6">
            {t("label")}
          </span>
          
          {/* Tytuł */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-slate-900 dark:text-white">
            {t("title")}
          </h2>
          
          {/* Opis */}
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* GRID (Siatka kafelków) */}
        {/* Mobile: 1 kolumna, Tablet: 2, Desktop: 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((key) => {
            // @ts-ignore
            const Icon = CARD_ICONS[key];
            return (
              <div 
                key={key} 
                className={cn(
                  "group relative p-8 rounded-3xl transition-all duration-300",
                  // Style dla Light Mode (Białe karty, cień)
                  "bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1",
                  // Style dla Dark Mode (Ciemne karty, glow)
                  "dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10"
                )}
              >
                {/* Ikona */}
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8" />
                </div>
                
                {/* Tekst */}
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">
                    {t(`${key}.title`)}
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(`${key}.desc`)}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}