"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTranslations } from "next-intl";
import { Mail, ArrowLeft, HardHat, Building2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center py-20 relative overflow-hidden">
        {/* Tło Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="container px-4 max-w-4xl relative z-10 text-center">
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{t("title")}</h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">{t("subtitle")}</p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            
            {/* Karta: Status Budowy */}
            <div className="bg-card/50 border border-primary/20 rounded-3xl p-8 backdrop-blur-md shadow-xl relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
              
              <div className="mb-6 h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                <HardHat className="h-6 w-6" />
              </div>
              
              <h2 className="text-2xl font-bold mb-3">{t("status_title")}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {t("status_desc")}
              </p>
            </div>

            {/* Karta: Dane Kontaktowe */}
            <div className="bg-card/50 border border-border rounded-3xl p-8 backdrop-blur-md shadow-xl flex flex-col justify-center">
               <div className="mb-6 h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Building2 className="h-6 w-6" />
              </div>
              
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">{t("email_label")}</span>
              <a 
                href="mailto:hello@arrio.app" 
                className="text-3xl font-bold text-foreground hover:text-primary transition-colors flex items-center gap-3"
              >
                hello@arrio.app
                <Mail className="h-6 w-6 text-primary" />
              </a>
            </div>

          </div>

          <div className="mt-12">
            {/* Zmieniamy Link na zwykłe <a> */}
            <a href="/">
              <Button variant="outline" className="gap-2 h-12 px-8 rounded-xl">
                <ArrowLeft className="h-4 w-4" />
                {t("btn_back")}
              </Button>
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}