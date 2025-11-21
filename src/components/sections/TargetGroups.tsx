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
    // NOWA KARTA: Sektor prywatny / Językowe (Pomarańczowy)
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

  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto max-w-[1400px]"> 
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            {t("title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* ZMIANA: lg:grid-cols-4 (4 kolumny) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GROUPS.map((group, index) => (
            <div 
              key={index} 
              className="flex flex-col h-full p-6 rounded-2xl border border-border/60 bg-card/30 backdrop-blur-md hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
            >
              {/* Ikona z tłem w kolorze akcentu */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${group.bg} group-hover:scale-110 transition-transform`}>
                <group.icon className={`h-6 w-6 ${group.accent}`} />
              </div>

              <h3 className="text-lg font-bold mb-2">{t(`groups.${group.key}.title`)}</h3>
              
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed h-10">
                {t(`groups.${group.key}.desc`)}
              </p>

              {/* Lista funkcji */}
              <ul className="space-y-3 mt-auto pt-4 border-t border-border/30">
                {["f1", "f2", "f3"].map((featKey) => (
                  <li key={featKey} className="flex items-start gap-2 text-xs font-medium text-muted-foreground/80">
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${group.accent}`} />
                    <span>{t(`groups.${group.key}.${featKey}`)}</span>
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