"use client";

import { Header } from "@/components/layout/Header";
import { useTranslations } from "next-intl";
import { Mail, MessageSquare, MapPin, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 py-24">
        <div className="container px-4 mx-auto max-w-6xl">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
             <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{t("hero_title")}</h1>
             <p className="text-xl text-muted-foreground">{t("hero_subtitle")}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-20">
             {/* Karta 1: Sprzedaż */}
             <div className="bg-card border border-border p-8 rounded-3xl flex flex-col items-start hover:border-primary/50 transition-colors">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 mb-6"><Mail className="h-6 w-6"/></div>
                <h3 className="text-xl font-bold mb-2">{t("sales_title")}</h3>
                <p className="text-muted-foreground mb-6 flex-1">{t("sales_desc")}</p>
                <a href="mailto:sales@arrio.app" className="text-primary font-bold hover:underline">sales@arrio.app</a>
             </div>

             {/* Karta 2: Wsparcie (Główna) */}
             <div className="bg-primary/5 border border-primary p-8 rounded-3xl flex flex-col items-start relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-xl">24/7</div>
                <div className="p-3 rounded-xl bg-primary text-primary-foreground mb-6"><MessageSquare className="h-6 w-6"/></div>
                <h3 className="text-xl font-bold mb-2">{t("support_title")}</h3>
                <p className="text-muted-foreground mb-6 flex-1">{t("support_desc")}</p>
                <a href="mailto:hello@arrio.app" className="text-primary font-bold hover:underline">hello@arrio.app</a>
             </div>

             {/* Karta 3: Partnerzy */}
             <div className="bg-card border border-border p-8 rounded-3xl flex flex-col items-start hover:border-primary/50 transition-colors">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 mb-6"><MapPin className="h-6 w-6"/></div>
                <h3 className="text-xl font-bold mb-2">{t("partners_title")}</h3>
                <p className="text-muted-foreground mb-6 flex-1">{t("partners_desc")}</p>
                <span className="text-foreground font-medium">Warsaw, Poland (HQ)</span>
             </div>
          </div>

          {/* Sekcja Statusu */}
          <div className="bg-secondary/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-background border border-border"><Clock className="h-8 w-8 text-muted-foreground"/></div>
                <div>
                    <h4 className="text-lg font-bold mb-1">{t("hours_title")}</h4>
                    <p className="text-muted-foreground">{t("hours_desc")}</p>
                    <p className="text-primary font-medium mt-2">09:00 - 17:00 (CET)</p>
                </div>
             </div>
             <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-background border border-border"><Phone className="h-8 w-8 text-muted-foreground"/></div>
                <div>
                    <h4 className="text-lg font-bold mb-1">{t("phone_title")}</h4>
                    <p className="text-muted-foreground max-w-xs">{t("phone_desc")}</p>
                </div>
             </div>
          </div>

        </div>
      </main>

    </div>
  );
}