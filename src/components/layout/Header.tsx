"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ModeToggle } from "@/components/common/ModeToggle";
import { LangSwitcher } from "@/components/common/LangSwitcher";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const t = useTranslations("Navigation");
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  // Funkcja budująca linki. Jeśli jesteśmy na podstronie, dodaje '/' na początek.
  const getNavLink = (hash: string) => `/${locale}${hash}`;

  const navLinks = [
    { href: "#features", label: t("features") },
    { href: "#roadmap", label: t("roadmap") },
    { href: "#pricing", label: t("pricing") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8 mx-auto">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold shadow-sm group-hover:scale-105 transition-transform">
            A
          </div>
          <span className="text-lg font-bold tracking-tight">Arrio.</span>
        </Link>

        {/* NAWIGACJA DESKTOP */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              // Używamy zwykłego href z pełną ścieżką (np. /pl#features)
              // To gwarantuje powrót na główną z podstron
              href={getNavLink(link.href)} 
              className="hover:text-primary transition-colors hover:bg-secondary/50 px-3 py-1.5 rounded-md"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* PRAWA STRONA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="scale-90 sm:scale-100 flex items-center gap-2">
            <LangSwitcher />
            <ModeToggle />
          </div>
          
          <div className="hidden md:block h-6 w-[1px] bg-border/60 mx-1" />

          <Button className="hidden md:inline-flex font-semibold shadow-md">
            {t("login")}
          </Button>

          <button 
            className="md:hidden p-2 ml-1 text-foreground hover:bg-secondary/50 rounded-md transition-colors" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-16 left-0 right-0 bg-background border-b border-border overflow-hidden md:hidden flex flex-col"
          >
            <div className="p-4 flex flex-col gap-6">
              <nav className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={getNavLink(link.href)}
                    onClick={closeMenu}
                    className="text-lg font-medium px-4 py-4 rounded-xl hover:bg-secondary/50 border border-transparent hover:border-border/50 transition-all flex items-center justify-between group"
                  >
                    {link.label}
                    <span className="text-muted-foreground group-hover:text-primary text-sm">→</span>
                  </a>
                ))}
              </nav>

              <div className="mt-auto pt-4 border-t border-border/40">
                <Button className="w-full font-bold text-lg h-14 shadow-lg" onClick={closeMenu}>
                  {t("login")}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}