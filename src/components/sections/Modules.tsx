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
  Mail,       // Nowa ikona
  BarChart    // Nowa ikona
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Przypisanie ikon do kluczy z JSON
const MODULE_ICONS = {
  gradebook: BookOpen,
  attendance: CalendarDays,
  messages: MessageSquare,
  homework: FileText,
  resources: HardDrive,
  mail: Mail,          // Poczta
  reports: BarChart    // Raporty
};

export function Modules() {
  const t = useTranslations("Modules");
  
  // Lista kluczy musi pasować do JSON. Dodaliśmy 'mail' i 'reports'.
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
          
          {/* LEWA KOLUMNA: Przełączniki */}
          <div className="flex flex-col gap-3">
            {moduleKeys.map((key) => {
              // @ts-ignore
              const Icon = MODULE_ICONS[key as keyof typeof MODULE_ICONS];
              
              return (
                <div 
                  key={key}
                  onMouseEnter={() => setActiveModule(key)}
                  className={cn(
                    "group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer",
                    activeModule === key 
                      ? "bg-secondary/60 border-primary/50 shadow-lg shadow-primary/5" 
                      : "bg-card/50 border-border hover:bg-secondary/30"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "p-2.5 rounded-lg transition-colors",
                      activeModule === key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={cn(
                      "font-medium transition-colors",
                      activeModule === key ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {t(`list.${key}.label`)}
                    </span>
                  </div>

                  {/* Switch Wizualny */}
                  <div className={cn(
                    "w-10 h-6 rounded-full relative transition-colors duration-300",
                    activeModule === key ? "bg-primary" : "bg-muted"
                  )}>
                    <div className={cn(
                      "absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300",
                      activeModule === key ? "left-5" : "left-1"
                    )} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* PRAWA KOLUMNA: Podgląd */}
          <div className="relative h-full min-h-[500px] lg:sticky lg:top-24 rounded-2xl border border-border bg-card/30 backdrop-blur-sm p-8 flex flex-col items-center justify-center text-center shadow-2xl overflow-hidden">
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />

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
                    className="relative z-10 max-w-sm w-full"
                  >
                    <div className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white mb-8 shadow-2xl shadow-primary/30">
                      <Icon className="h-10 w-10" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {t(`list.${key}.label`)}
                    </h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {t(`list.${key}.desc`)}
                    </p>

                    {/* Fake UI Element - Dynamiczny dla każdego modułu */}
                    <div className="mt-10 p-5 rounded-xl bg-background/80 border border-border text-left w-full shadow-inner">
                      <div className="flex gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500/40" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                        <div className="w-3 h-3 rounded-full bg-green-500/40" />
                      </div>
                      <div className="space-y-3">
                        <div className="h-3 w-3/4 bg-primary/20 rounded animate-pulse" />
                        <div className="h-3 w-1/2 bg-muted rounded animate-pulse" />
                        <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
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