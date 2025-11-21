"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Tło Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-8 md:p-16 text-center shadow-2xl">
          
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            Gotowy na cyfrową transformację?
          </h2>
          
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Dołącz do organizacji, które zamieniły setki arkuszy Excel na jeden, spójny system operacyjny Arrio.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="h-12 px-8 text-base font-semibold">
              Umów darmowe demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <Button className="h-12 px-8 text-base bg-transparent border border-input hover:bg-secondary text-foreground">
              <Mail className="mr-2 h-4 w-4" />
              Napisz do nas
            </Button>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            Nie wymagamy karty kredytowej. Pilotaż jest darmowy przez 14 dni.
          </p>

        </div>
      </div>
    </section>
  );
}