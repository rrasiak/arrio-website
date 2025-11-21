"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation"; // Tylko dla logo

export function Footer() {
  const tLegal = useTranslations("Legal");
  const tContact = useTranslations("Contact");
  const locale = useLocale();

  // Ta funkcja działa jak wpisanie adresu w pasek przeglądarki i wciśnięcie Enter.
  // Nie ma prawa nie zadziałać, jeśli pliki istnieją.
  const forceNavigation = (path: string) => {
    const url = `/${locale}${path}`;
    window.location.assign(url);
  };

  return (
    <footer className="py-12 border-t border-border bg-background/50 backdrop-blur-sm mt-auto relative z-50">
      <div className="container px-4 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Lewa strona - Logo */}
        <div className="text-center md:text-left">
          <Link href="/" className="font-bold text-lg mb-2 flex items-center justify-center md:justify-start gap-2 hover:opacity-80 transition-opacity">
            <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-[10px] text-primary-foreground font-bold">
              A
            </div>
            Arrio.
          </Link>
          <p className="text-sm text-muted-foreground">
            System operacyjny dla nowoczesnych organizacji. <br/>
            &copy; 2025 Arrio Systems.
          </p>
        </div>

        {/* Prawa strona - Przyciski wymuszające nawigację */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground font-medium">
           
           <button 
             onClick={() => forceNavigation('/contact')}
             className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none"
           >
             {tContact("title")}
           </button>

           <button 
             onClick={() => forceNavigation('/privacy')}
             className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none"
           >
             {tLegal("privacy_title")}
           </button>

           <button 
             onClick={() => forceNavigation('/terms')}
             className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none"
           >
             {tLegal("terms_title")}
           </button>
           
        </div>
      </div>
    </footer>
  );
}