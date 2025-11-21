"use client";

import { useTranslations } from "next-intl";
import { BellRing, ScanLine, MessageSquareText, Apple, Play, Smartphone, BookOpen, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileApp() {
  const t = useTranslations("MobileApp");

  return (
    <section className="py-24 bg-background overflow-hidden border-y border-border/40">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* LEWA STRONA - Tekst */}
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

            <ul className="space-y-5 inline-block text-left">
              <li className="flex items-center gap-4 text-foreground/90">
                 <div className="p-2 rounded-full bg-primary/10 text-primary"><BellRing className="h-5 w-5" /></div>
                 <span className="font-medium">{t("feature1")}</span>
              </li>
              <li className="flex items-center gap-4 text-foreground/90">
                 <div className="p-2 rounded-full bg-primary/10 text-primary"><ScanLine className="h-5 w-5" /></div>
                 <span className="font-medium">{t("feature2")}</span>
              </li>
              <li className="flex items-center gap-4 text-foreground/90">
                 <div className="p-2 rounded-full bg-primary/10 text-primary"><MessageSquareText className="h-5 w-5" /></div>
                 <span className="font-medium">{t("feature3")}</span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">
              <Button variant="outline" className="h-14 px-6 rounded-xl gap-3 border-border bg-card hover:bg-accent text-foreground">
                <Apple className="h-7 w-7" />
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] uppercase opacity-60">Download on the</span>
                  <span className="font-bold text-sm">App Store</span>
                </div>
              </Button>
              <Button variant="outline" className="h-14 px-6 rounded-xl gap-3 border-border bg-card hover:bg-accent text-foreground">
                <Play className="h-6 w-6 fill-current" />
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] uppercase opacity-60">Get it on</span>
                  <span className="font-bold text-sm">Google Play</span>
                </div>
              </Button>
            </div>
          </div>

          {/* PRAWA STRONA - Mockup Telefonu (EDUKACJA) */}
          <div className="flex-1 relative flex justify-center mt-12 lg:mt-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[400px] bg-primary/30 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative w-[280px] h-[580px] bg-black border-[8px] border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden z-10 ring-1 ring-white/10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-xl z-20" />
              
              {/* EKRAN */}
              <div className="w-full h-full bg-slate-950 flex flex-col relative text-white font-sans">
                 {/* Header Ucznia */}
                 <div className="pt-12 pb-6 px-6 bg-gradient-to-b from-blue-900 to-slate-950">
                    <div className="flex justify-between items-center mb-4">
                        <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">AK</div>
                        <div className="p-2 bg-white/10 rounded-full"><BellRing className="h-4 w-4" /></div>
                    </div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">{t("Mockup.header_hi")}</div>
                    <div className="text-xl font-bold">{t("Mockup.header_title")}</div>
                 </div>
                 
                 {/* Treść Aplikacji */}
                 <div className="p-4 space-y-4 overflow-hidden">
                    
                    {/* Widget 1: Nowa Ocena */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg relative overflow-hidden">
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 bg-white/20 rounded-lg"><GraduationCap className="h-5 w-5" /></div>
                            <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">NOWA</span>
                        </div>
                        <div className="text-xs opacity-80 mb-1">{t("Mockup.notif_title")}</div>
                        <div className="font-bold text-sm">{t("Mockup.notif_desc")}</div>
                    </div>

                    {/* Widget 2: Lista Zadań */}
                    <div className="space-y-2">
                        <div className="text-xs text-slate-500 font-bold uppercase px-1 mb-2">{t("Mockup.tasks_title")}</div>
                        
                        <div className="flex items-center p-3 rounded-xl bg-white/5 border border-white/5">
                            <div className="h-10 w-10 rounded-lg bg-orange-500/20 text-orange-500 flex items-center justify-center shrink-0">
                                <BookOpen className="h-5 w-5" />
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

                 {/* Bottom Nav */}
                 <div className="mt-auto h-16 bg-slate-900 border-t border-white/5 flex justify-around items-center px-2">
                    <div className="h-10 w-10 rounded-full flex items-center justify-center text-primary bg-primary/10"><div className="h-4 w-4 bg-current rounded-sm" /></div>
                    <div className="h-10 w-10 rounded-full flex items-center justify-center text-slate-500"><div className="h-4 w-4 border-2 border-current rounded-full" /></div>
                    <div className="h-10 w-10 rounded-full flex items-center justify-center text-slate-500"><div className="h-4 w-4 bg-current rounded-sm opacity-50" /></div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}