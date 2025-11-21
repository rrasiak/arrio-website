"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { 
  BookOpen, 
  CalendarDays, 
  MessageSquare, 
  FileText, 
  HardDrive,
  Mail,       
  BarChart    
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MODULE_ICONS = {
  gradebook: BookOpen,
  attendance: CalendarDays,
  messages: MessageSquare,
  homework: FileText,
  resources: HardDrive,
  mail: Mail,          
  reports: BarChart    
};

export function Modules() {
  const t = useTranslations("Modules");
  
  const moduleKeys = ["gradebook", "attendance", "messages", "homework", "resources", "mail", "reports"];
  
  const [activeModule, setActiveModule] = useState("gradebook");

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="features">
      {/* Tło dekoracyjne */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <div className="container px-4 mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            {t("title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* === LISTA MODUŁÓW (Dla Mobile i Desktop) === */}
          <div className="flex flex-col gap-3">
            {moduleKeys.map((key) => {
              // @ts-ignore
              const Icon = MODULE_ICONS[key as keyof typeof MODULE_ICONS];
              const isActive = activeModule === key;
              
              return (
                <div 
                  key={key}
                  onClick={() => setActiveModule(key)} // Kliknięcie na mobile
                  onMouseEnter={() => setActiveModule(key)} // Najazd na desktop
                  className={cn(
                    "group overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer",
                    isActive 
                      ? "bg-secondary/40 border-primary/50 shadow-lg shadow-primary/5" 
                      : "bg-card/50 border-border hover:bg-secondary/30"
                  )}
                >
                  {/* NAGŁÓWEK POZYCJI */}
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-2.5 rounded-lg transition-colors",
                        isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      )}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={cn(
                        "font-medium transition-colors text-base",
                        isActive ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {t(`list.${key}.label`)}
                      </span>
                    </div>

                    {/* Switch Wizualny */}
                    <div className={cn(
                      "w-10 h-6 rounded-full relative transition-colors duration-300",
                      isActive ? "bg-primary" : "bg-muted"
                    )}>
                      <div className={cn(
                        "absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300",
                        isActive ? "left-5" : "left-1"
                      )} />
                    </div>
                  </div>

                  {/* === TREŚĆ ROZWIJANA (TYLKO MOBILE - lg:hidden) === */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="lg:hidden"
                      >
                        <div className="px-4 pb-6 pt-2 border-t border-border/50">
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                             {t(`list.${key}.desc`)}
                          </p>
                          
                          {/* Mini podgląd UI dla mobile */}
                          <div className="p-4 rounded-xl bg-background/50 border border-border shadow-inner">
                            <div className="flex gap-2 mb-3">
                              <div className="w-2 h-2 rounded-full bg-red-500/40" />
                              <div className="w-2 h-2 rounded-full bg-yellow-500/40" />
                              <div className="w-2 h-2 rounded-full bg-green-500/40" />
                            </div>
                            <div className="space-y-2">
                                <div className="h-2 w-3/4 bg-primary/20 rounded animate-pulse" />
                                <div className="h-2 w-1/2 bg-muted rounded animate-pulse" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* === DUŻY PODGLĄD (TYLKO DESKTOP - hidden lg:flex) === */}
          <div className="hidden lg:flex relative h-full min-h-[500px] sticky top-24 rounded-3xl border border-border bg-card/30 backdrop-blur-md p-10 flex-col items-center justify-center text-center shadow-2xl overflow-hidden">
            
            {/* Glow w tle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

            <AnimatePresence mode="wait">
              {moduleKeys.map((key) => {
                 // @ts-ignore
                const Icon = MODULE_ICONS[key as keyof typeof MODULE_ICONS];

                return activeModule === key && (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10 w-full max-w-md"
                  >
                    {/* Ikona */}
                    <div className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white mb-8 shadow-2xl shadow-primary/30 ring-1 ring-white/20">
                      <Icon className="h-10 w-10" />
                    </div>
                    
                    {/* Teksty */}
                    <h3 className="text-3xl font-bold text-foreground mb-4">
                      {t(`list.${key}.label`)}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                      {t(`list.${key}.desc`)}
                    </p>

                    {/* Mockup UI Desktop */}
                    <div className="p-6 rounded-2xl bg-background/80 border border-border text-left w-full shadow-inner ring-1 ring-white/5">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                        </div>
                        <div className="h-2 w-20 bg-muted rounded-full" />
                      </div>
                      <div className="space-y-4">
                        <div className="h-4 w-3/4 bg-primary/20 rounded animate-pulse" />
                        <div className="h-4 w-full bg-muted/50 rounded animate-pulse delay-75" />
                        <div className="h-4 w-5/6 bg-muted/50 rounded animate-pulse delay-150" />
                        <div className="h-4 w-2/3 bg-muted/50 rounded animate-pulse delay-200" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}