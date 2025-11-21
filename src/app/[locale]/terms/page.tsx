"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";

export default function TermsPage() {
  const t = useTranslations("Legal");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 py-24">
        <div className="container px-4 max-w-3xl mx-auto">
          
          <div className="mb-12 pb-8 border-b border-border/50">
             <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6">
                <FileText className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold mb-4 tracking-tight">{t("terms_title")}</h1>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">{t("updated")}</p>
          </div>

          <div className="space-y-12 text-lg leading-relaxed text-muted-foreground">
            
            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{t("terms.intro_title")}</h2>
              <p>{t("terms.intro_content")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{t("terms.service_title")}</h2>
              <p>{t("terms.service_content")}</p>
            </section>

            <section className="p-6 rounded-2xl bg-card border border-border">
              <h2 className="text-xl font-bold mb-4 text-foreground">{t("terms.resp_title")}</h2>
              <p className="text-sm">{t("terms.resp_content")}</p>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}