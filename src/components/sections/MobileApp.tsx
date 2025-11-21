"use client";

import { useTranslations } from "next-intl";
import { BellRing, ScanLine, MessageSquareText, Apple, Play, Smartphone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileApp() {
  const t = useTranslations("MobileApp");

  return (
    <section className="py-24 bg-background overflow-hidden border-y border-border/40 relative">
      <div className="container px-4 mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* LEWA STRONA: Tekst */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary border border-primary/20">
              <Smartphone className="h-4 w-4" />
              {t("badge")}
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              {t("title")}
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>

            {/* Lista - Używamy divów zamiast ul/li dla pewności stylowania */}
            <div className="space-y-4 inline-block text-left">
              <div className="flex items-center gap-4 text-foreground/90">
                 <div className="p-2 rounded-full bg-primary/20 text-primary"><BellRing className="h-5 w-5" /></div>
                 <span className="font-medium">{t("feature1")}</span>
              </div>
              <div className="flex items-center gap-4 text-foreground/90">
                 <div className="p-2 rounded-full bg-primary/20 text-primary"><ScanLine className="h-5 w-5" /></div>
                 <span className="font-medium">{t("feature2")}</span>
              </div>
              <div className="flex items-center gap-4 text-foreground/90">
                 <div className="p-2 rounded-full bg-primary/20 text-primary"><MessageSquareText className="h-5 w-5" /></div>
                 <span className="font-medium">{t("feature3")}</span>
              </div>
            </div>

            {/* Przyciski - Sztywne tło, żeby nie były przezroczyste */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">
              <Button variant="outline" className="h-14 px-6 rounded-xl gap-3 border-border bg-card text-foreground hover:bg-secondary hover:text-primary transition-all">
                <Apple className="h-7 w-7" />
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] uppercase opacity-60">Download on the</span>
                  <span className="font-bold text-sm">App Store</span>
                </div>
              </Button>
              
              <Button variant="outline" className="h-14 px-6 rounded-xl gap-3 border-border bg-card text-foreground hover:bg-secondary hover:text-primary transition-all">
                <Play className="h-6 w-6 fill-current" />
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] uppercase opacity-60">Get it on</span>
                  <span className="font-bold text-sm">Google Play</span>
                </div>
              </Button>
            </div>
          </div>

          {/* PRAWA STRONA: Mockup Telefonu */}
          <div className="flex-1 relative flex justify-center mt-12 lg:mt-0">
            
            {/* Obudowa Telefonu - Sztywne wymiary i kolory */}
            <div className="relative w-[300px] h-[600px] bg-black border-[8px] border-gray-800 rounded-[3rem] shadow-2xl overflow-hidden z-20 ring-1 ring-white/10">
              
              {/* Notch (Wcięcie u góry) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-xl z-30" />
              
              {/* EKRAN - Sztywne tło slate-950 */}
              <div className="w-full h-full bg-slate-950 flex flex-col relative text-white font-sans overflow-hidden">
                 
                 {/* Header aplikacji */}
                 <div className="pt-12 pb-6 px-6 bg-slate-900 border-b border-white/5">
                    <div className="flex justify-between items-center mb-4">
                        <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs">JA</div>
                        <BellRing className="h-5 w-5 text-white/60" />
                    </div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">{t("Mockup.header_hi")}</div>
                    <div className="text-xl font-bold">{t("Mockup.header_title")}</div>
                 </div>
                 
                 {/* Treść aplikacji */}
                 <div className="p-4 space-y-4 flex-1 overflow-y-auto">
                    
                    {/* Karta: Nowa ocena */}
                    <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-lg relative overflow-hidden">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold bg-black/20 px-2 py-1 rounded">NOWE</span>
                        </div>
                        <div className="text-xs opacity-80 mb-1">{t("Mockup.notif_title")}</div>
                        <div className="font-bold text-sm">{t("Mockup.notif_desc")}</div>
                    </div>

                    {/* Lista Zadań */}
                    <div className="space-y-2">
                        <div className="text-xs text-slate-500 font-bold uppercase px-1 mb-2">{t("Mockup.tasks_title")}</div>
                        
                        <div className="flex items-center p-3 rounded-xl bg-white/5 border border-white/5">
                            <div className="h-10 w-10 rounded-lg bg-orange-500/20 text-orange-500 flex items-center justify-center shrink-0">
                                <ScanLine className="h-5 w-5" />
                            </div>
                            <div className="ml-3">
                                <div className="text-sm font-medium">{t("Mockup.task1_title")}</div>
                                <div className="text-[10px] text-slate-400">{t("Mockup.task1_time")}</div>
                            </div>
                        </div>

                        <div className="flex items-center p-3 rounded-xl bg-white/5 border border-white/5">
                            <div className="h-10 w-10 rounded-lg bg-purple-500/20 text-purple-500 flex items-center justify-center shrink-0">
                                <MessageSquareText className="h-5 w-5" />
                            </div>
                            <div className="ml-3">
                                <div className="text-sm font-medium">{t("Mockup.task2_title")}</div>
                                <div className="text-[10px] text-slate-400">{t("Mockup.task2_time")}</div>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}