"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation"; // Tylko dla logo

export function Footer() {
  // Pobieramy główne sekcje tłumaczeń
  const tLegal = useTranslations("Legal");
  const tContact = useTranslations("Contact");
  const locale = useLocale();

  return (
    <footer className="py-12 border-t border-border bg-background/90 backdrop-blur-xl mt-auto relative z-[100]">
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

        {/* Prawa strona - TWARDE LINKI HTML */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground font-medium">
           
           {/* Używamy href z pełną ścieżką językową. To naprawia problem "#" */}
           <a href={`/${locale}/contact`} className="hover:text-foreground transition-colors cursor-pointer">
             {tContact("title")}
           </a>

           <a href={`/${locale}/privacy`} className="hover:text-foreground transition-colors cursor-pointer">
             {tLegal("privacy_title")}
           </a>

           <a href={`/${locale}/terms`} className="hover:text-foreground transition-colors cursor-pointer">
             {tLegal("terms_title")}
           </a>
           
        </div>
      </div>
    </footer>
  );
}