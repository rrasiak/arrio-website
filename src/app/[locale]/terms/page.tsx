"use client";

import { Header } from "@/components/layout/Header";
import { useTranslations } from "next-intl";
import { Scale, FileText } from "lucide-react";

export default function TermsPage() {
  const t = useTranslations("Legal.Terms");
  const sections = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 py-24">
        <div className="container px-4 max-w-4xl mx-auto">
          
          <div className="mb-16 border-b border-border/50 pb-10 text-center md:text-left">
            <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-blue-500/10 text-blue-600 mb-6">
                <Scale className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{t("title")}</h1>
            <div className="flex flex-col md:flex-row gap-4 text-sm text-muted-foreground uppercase tracking-widest font-medium">
                <span>{t("effective_date")}</span>
                <span className="hidden md:inline">•</span>
                <span>Arrio Systems SaaS Agreement</span>
            </div>
          </div>

          <div className="grid gap-12">
            {sections.map((num) => (
              <section key={num} className="group">
                <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-3 group-hover:text-primary transition-colors">
                  <span className="text-primary/40 group-hover:text-primary transition-colors">§{num}.</span> 
                  {t(`s${num}_title`)}
                </h2>
                <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
                   {t(`s${num}_content`)}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-20 p-8 rounded-3xl bg-secondary/20 border border-border flex items-center gap-4">
            <FileText className="h-6 w-6 text-primary" />
            <p className="text-sm text-muted-foreground">
                {t("disclaimer")}
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}