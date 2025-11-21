"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl"; // <--- Importujemy hook tłumaczeń

export function CTA() {
  const t = useTranslations("CTA"); // <--- Pobieramy sekcję CTA z pliku JSON

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Tło Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-16 text-center shadow-2xl">
          
          {/* Tytuł z tłumaczeń */}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            {t("title")}
          </h2>
          
          {/* Podtytuł z tłumaczeń */}
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="h-12 px-8 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90">
              {t("btn_demo")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <Button variant="outline" className="h-12 px-8 text-base bg-transparent border-input hover:bg-secondary text-foreground">
              <Mail className="mr-2 h-4 w-4" />
              {t("btn_contact")}
            </Button>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            {t("note")}
          </p>

        </div>
      </div>
    </section>
  );
}