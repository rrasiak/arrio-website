import { Header } from "@/components/layout/Header";
import { ScrollReveal } from "@/components/common/ScrollReveal";

// Importy sekcji
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { TargetGroups } from "@/components/sections/TargetGroups";
import { Modules } from "@/components/sections/Modules";
import { Onboarding } from "@/components/sections/Onboarding";
import { Pricing } from "@/components/sections/Pricing";
import { MobileApp } from "@/components/sections/MobileApp";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { Roadmap } from "@/components/sections/Roadmap";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Header />
      
      {/* Klucz 'locale' wymusza odświeżenie przy zmianie języka */}
      <main className="flex-1" key={locale}>
        
        {/* 1. Hero (Bez scroll reveal - widoczne od razu) */}
        <Hero />
        
        {/* 2. Standardy Bezpieczeństwa (Zaraz pod Hero) 
            Używamy 'animate-in' zamiast ScrollReveal, żeby zawsze się ładowało na górze strony
        */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 fill-mode-forwards">
          <TrustedBy />
        </div>

        {/* 3. Grupy docelowe */}
        <ScrollReveal>
          <TargetGroups />
        </ScrollReveal>
        
        {/* 4. Moduły */}
        <ScrollReveal>
          <Modules />
        </ScrollReveal>
        
        {/* 5. Wdrożenie */}
        <ScrollReveal>
          <Onboarding />
        </ScrollReveal>

        {/* 6. Cennik */}
        <ScrollReveal>
          <Pricing />
        </ScrollReveal>
        
        {/* 7. Pytania */}
        <ScrollReveal>
          <FAQ />
        </ScrollReveal>

        {/* 8. Aplikacja Mobilna */}
        <ScrollReveal>
          <MobileApp />
        </ScrollReveal>

        {/* 9. CTA */}
        <ScrollReveal>
          <CTA />
        </ScrollReveal>

        {/* 10. Roadmapa */}
        <ScrollReveal>
          <Roadmap />
        </ScrollReveal>

      </main>
      
      <footer className="py-12 border-t border-border bg-background/50 backdrop-blur-sm">
        <div className="container px-4 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="font-bold text-lg mb-2 flex items-center justify-center md:justify-start gap-2">
              <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-[10px] text-primary-foreground font-bold">A</div>
              Arrio.
            </div>
            <p className="text-sm text-muted-foreground">
              System operacyjny dla nowoczesnych organizacji. <br/>
              &copy; 2025 Arrio Systems.
            </p>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground font-medium">
             <a href="#" className="hover:text-foreground transition-colors">Kontakt</a>
             <a href="#" className="hover:text-foreground transition-colors">Polityka Prywatności</a>
             <a href="#" className="hover:text-foreground transition-colors">Regulamin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}