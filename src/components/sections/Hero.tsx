"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Tło Glow - Delikatniejsze */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/15 blur-[120px] rounded-full pointer-events-none opacity-40 mix-blend-multiply dark:mix-blend-normal" />

      <div className="container relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto px-4">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm bg-slate-50/80 dark:bg-secondary/30 mb-8 shadow-sm">
          <Sparkles className="h-3 w-3 text-primary" />
          <span>{t("badge")}</span>
        </div>

        {/* Główny Nagłówek - ZMNIEJSZONY (text-5xl / md:text-6xl) */}
        <h1 className="text-4xl font-extrabold tracking-tight leading-tight sm:text-5xl md:text-6xl mb-6 text-foreground">
          {t("title_line1")} <br />
          {t("title_line2")} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400">
            {t("title_gradient")}
          </span>
        </h1>

        {/* Podtytuł */}
        <p className="max-w-2xl leading-relaxed text-muted-foreground text-base sm:text-lg mb-10">
          {t("subtitle")}
        </p>

        {/* Formularz */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md p-2 rounded-2xl backdrop-blur-sm border border-border/60 bg-white/80 shadow-xl shadow-black/5 dark:bg-secondary/40 dark:border-white/10 dark:shadow-none transition-all">
          <input 
            type="email" 
            placeholder={t("placeholder")} 
            className="flex-1 bg-transparent border-none px-4 py-3 text-sm md:text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none w-full"
          />
          <Button className="w-full sm:w-auto h-12 rounded-xl font-semibold shadow-md px-6 text-sm md:text-base">
            {t("cta")}
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground mt-6 opacity-80">
          {t("spam_note")}
        </p>

      </div>
    </section>
  );
}