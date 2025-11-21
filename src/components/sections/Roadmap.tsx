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
    <section className="py-32 bg-black text-white relative overflow-hidden" id="roadmap">
      
      {/* Subtelna siatka w tle tylko dla tej sekcji */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

      <div className="container px-4 mx-auto max-w-5xl relative z-10">
        
        {/* NAGŁÓWEK Z ANIMACJĄ */}
        <div className="flex flex-col items-center text-center mb-24 relative">
          
          {/* Animacja w tle nagłówka ("Ciekawa ale prosta") */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-blue-500/30 blur-[60px] rounded-full animate-pulse pointer-events-none" />
          
          <span className="text-xs font-mono text-blue-400 uppercase tracking-[0.2em] mb-4 relative z-10">
            {t("label")}
          </span>
          
          <h2 className="text-3xl md:text-4xl font-bold relative z-10 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            {t("title")}
          </h2>
          
          <p className="max-w-xl mx-auto text-sm text-slate-400 mt-4 leading-relaxed relative z-10">
            {t("subtitle")}
          </p>
        </div>

        {/* GRID 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {cards.map((key, index) => {
            // @ts-ignore
            const Icon = CARD_ICONS[key];
            return (
              <div 
                key={key} 
                className={cn(
                  "group relative p-8 bg-black hover:bg-slate-900/50 transition-colors duration-300",
                  // Dodajemy subtelne linie podziału
                  "outline outline-1 outline-white/5"
                )}
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="mb-5 inline-flex p-3 rounded-lg bg-white/5 text-slate-300 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {t(`${key}.title`)}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-400 transition-colors">
                    {t(`${key}.desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}