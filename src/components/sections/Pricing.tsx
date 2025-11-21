"use client";

import { useTranslations } from "next-intl";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Pricing() {
  const t = useTranslations("Pricing");
  const plans = ["edu", "business", "enterprise"];

  return (
    <section className="py-24 bg-background relative z-10" id="pricing">
      <div className="container px-4 mx-auto max-w-6xl">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4 text-foreground">
            {t("title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan}
              className={cn(
                "relative flex flex-col p-8 rounded-3xl border transition-all duration-300",
                // Sztywne kolory tła - koniec z przezroczystością, która psuje widok
                plan === "business" 
                  ? "bg-slate-900 border-primary shadow-2xl shadow-primary/20 scale-105 z-20" 
                  : "bg-card border-border hover:border-primary/30"
              )}
            >
              {plan === "business" && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <Star className="h-3 w-3 fill-current" /> RECOMMENDED
                </div>
              )}

              <h3 className="text-lg font-semibold text-primary mb-2 uppercase tracking-wide">
                {t(`plans.${plan}.name`)}
              </h3>
              
              <div className="mb-6 flex items-baseline">
                <span className="text-4xl font-bold text-foreground">
                  {t(`plans.${plan}.price`)}
                </span>
                {plan === "business" && (
                  <span className="text-sm text-muted-foreground ml-2">
                    {t("monthly")}
                  </span>
                )}
              </div>

              <p className="text-sm text-muted-foreground mb-8 h-12 leading-relaxed">
                {t(`plans.${plan}.desc`)}
              </p>

              <ul className="space-y-4 mb-8 flex-1">
                {["f1", "f2", "f3"].map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-green-500 shrink-0" />
                    <span className="text-foreground/80">{t(`plans.${plan}.${feat}`)}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan === "business" ? "default" : "outline"}
                className="w-full h-12 font-semibold"
              >
                {t(`plans.${plan}.cta`)}
              </Button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}