"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  const t = useTranslations("Legal");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 py-24">
        <div className="container px-4 max-w-3xl mx-auto">
          
          {/* Nagłówek Dokumentu */}
          <div className="mb-12 pb-8 border-b border-border/50">
            <div className="h-12 w-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 mb-6">
                <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="text-4xl font-bold mb-4 tracking-tight">{t("privacy_title")}</h1>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">{t("updated")}</p>
          </div>

          {/* Treść Dokumentu */}
          <div className="space-y-12 text-lg leading-relaxed text-muted-foreground">
            
            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{t("sections.admin_title")}</h2>
              <p>{t("sections.admin_content")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{t("sections.data_title")}</h2>
              <p>{t("sections.data_content")}</p>
            </section>

            <section className="p-6 rounded-2xl bg-card border border-border">
              <h2 className="text-xl font-bold mb-4 text-foreground">{t("sections.security_title")}</h2>
              <p className="text-sm">{t("sections.security_content")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{t("sections.rights_title")}</h2>
              <p>{t("sections.rights_content")}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">{t("sections.cookies_title")}</h2>
              <p>{t("sections.cookies_content")}</p>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}