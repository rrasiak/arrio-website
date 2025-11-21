"use client";

import { CalendarCheck, Rocket, Users } from "lucide-react";
import { useTranslations } from "next-intl";

const STEP_CONFIG = [
  { key: "s1", icon: CalendarCheck },
  { key: "s2", icon: Users },
  { key: "s3", icon: Rocket },
];

export function Onboarding() {
  const t = useTranslations("Onboarding");

  return (
    <section className="py-24 bg-background border-y border-border/40 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container px-4 mx-auto max-w-6xl relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">
            {t("title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEP_CONFIG.map((step) => (
            <div 
              key={step.key} 
              className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-6 inline-flex p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/5">
                <step.icon className="h-6 w-6 text-primary" />
              </div>

              <div className="text-xs font-bold tracking-widest text-muted-foreground mb-2 uppercase">
                {t(`steps.${step.key}.period`)}
              </div>

              <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                {t(`steps.${step.key}.title`)}
              </h3>

              <ul className="space-y-3">
                {["i1", "i2", "i3"].map((itemKey) => (
                  <li key={itemKey} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-purple-500 shrink-0 opacity-60" />
                    <span className="leading-relaxed">{t(`steps.${step.key}.${itemKey}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}