"use client";

import { ShieldCheck, Globe2, Lock, Server, CloudCog, Fingerprint } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const BADGE_ICONS = {
  rodo: ShieldCheck,
  encryption: Lock,
  servers: Globe2,
  uptime: Server,
  sso: CloudCog,
  audit: Fingerprint,
};

export function TrustedBy() {
  const t = useTranslations("TrustedBy");
  const keys = ["rodo", "encryption", "servers", "uptime", "sso", "audit"];

  return (
    // ZMIANA: Ciemniejsze tło sekcji w light mode (bg-slate-50), żeby kafelki się odcinały
    <section className="py-12 border-y border-border/60 bg-slate-50/80 dark:bg-secondary/20">
      <div className="container px-4 mx-auto">
        <p className="text-center text-sm text-muted-foreground font-bold mb-10 uppercase tracking-widest opacity-80">
          {t("label")}
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-center">
          {keys.map((key) => {
            // @ts-ignore
            const Icon = BADGE_ICONS[key];
            return (
              <div key={key} className="flex flex-col items-center gap-3 group cursor-default">
                {/* ZMIANA: Kafelki mają teraz białe tło i cień w Light Mode */}
                <div className={cn(
                  "p-4 rounded-2xl transition-all duration-300",
                  "bg-white border border-slate-200 shadow-sm", // Styl Light Mode
                  "dark:bg-white/5 dark:border-white/10 dark:shadow-none", // Styl Dark Mode
                  "group-hover:border-primary/50 group-hover:shadow-md group-hover:scale-105"
                )}>
                  <Icon className="h-6 w-6 text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors text-center">
                  {t(`badges.${key}`)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}