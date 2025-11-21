"use client";

import { Header } from "@/components/layout/Header";
import { useTranslations } from "next-intl";
import { ShieldCheck, Lock, Eye } from "lucide-react";

export default function PrivacyPage() {
  const t = useTranslations("Legal.Privacy");
  
  // Generujemy tablicę kluczy sekcji (np. s1, s2, s3...) - założymy, że jest ich 8
  const sections = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 py-24">
        <div className="container px-4 max-w-4xl mx-auto">
          
          {/* Header Dokumentu */}
          <div className="mb-16 border-b border-border/50 pb-10 text-center md:text-left">
            <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-green-500/10 text-green-600 mb-6">
                <ShieldCheck className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{t("title")}</h1>
            <div className="flex flex-col md:flex-row gap-4 text-sm text-muted-foreground uppercase tracking-widest font-medium">
                <span>{t("updated")}</span>
                <span className="hidden md:inline">•</span>
                <span>{t("version")}</span>
            </div>
          </div>

          {/* Treść Dokumentu */}
          <div className="grid gap-12">
            {sections.map((num) => (
              <section key={num} className="group">
                <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-3 group-hover:text-primary transition-colors">
                  <span className="text-primary/40 group-hover:text-primary transition-colors">0{num}.</span> 
                  {t(`s${num}_title`)}
                </h2>
                <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
                   {t(`s${num}_content`)}
                </div>
              </section>
            ))}
          </div>

          {/* Stopka dokumentu */}
          <div className="mt-20 p-8 rounded-3xl bg-secondary/20 border border-border flex items-center gap-4">
            <Lock className="h-6 w-6 text-primary" />
            <p className="text-sm text-muted-foreground">
                {t("footer_note")}
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}