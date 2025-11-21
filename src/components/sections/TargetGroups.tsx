"use client";

import { GraduationCap, HeartHandshake, Briefcase, CheckCircle2, Languages } from "lucide-react";
import { useTranslations } from "next-intl";

export function TargetGroups() {
  const t = useTranslations("TargetGroups");

  const GROUPS = [
    {
      key: "schools",
      icon: GraduationCap,
      accent: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      key: "languages",
      icon: Languages,
      accent: "text-orange-500",
      bg: "bg-orange-500/10"
    },
    {
      key: "ngo",
      icon: HeartHandshake,
      accent: "text-pink-500",
      bg: "bg-pink-500/10"
    },
    {
      key: "companies",
      icon: Briefcase,
      accent: "text-emerald-500",
      bg: "bg-emerald-500/10"
    }
  ];

  // Ograniczamy do 5 kluczowych funkcji
  const FEATURE_KEYS = ["f1", "f2", "f3", "f4", "f5"];

  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto max-w-[1600px]">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            {t("title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {GROUPS.map((group, index) => (
            <div 
              key={index} 
              className="flex flex-col h-full p-8 rounded-3xl border border-border/60 bg-card/30 backdrop-blur-md hover:shadow-2xl hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Ikona */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${group.bg} group-hover:scale-110 transition-transform shadow-sm`}>
                <group.icon className={`h-7 w-7 ${group.accent}`} />
              </div>

              <h3 className="text-xl font-bold mb-3">{t(`groups.${group.key}.title`)}</h3>
              
              {/* KLUCZOWA ZMIANA: min-h-[80px] wymusza równą wysokość dla opisu */}
              {/* Dzięki temu lista pod spodem zaczyna się zawsze w tym samym miejscu */}
              <p className="text-muted-foreground text-sm mb-0 leading-relaxed min-h-[80px]">
                {t(`groups.${group.key}.desc`)}
              </p>

              {/* Linia i Lista */}
              <div className="mt-auto pt-6 border-t border-border/40 w-full">
                <ul className="space-y-3">
                    {FEATURE_KEYS.map((featKey) => (
                    <li key={featKey} className="flex items-start gap-3 text-sm font-medium text-muted-foreground/90 group-hover:text-foreground transition-colors">
                        <CheckCircle2 className={`h-5 w-5 shrink-0 ${group.accent} opacity-70 group-hover:opacity-100`} />
                        <span className="leading-snug">{t(`groups.${group.key}.${featKey}`)}</span>
                    </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}