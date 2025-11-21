"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ModeToggle } from "@/components/common/ModeToggle";
import { LangSwitcher } from "@/components/common/LangSwitcher";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const t = useTranslations("Navigation");
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  // Linki z hashami do sekcji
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
            <a // Używamy <a> dla kotwic na tej samej stronie dla płynnego scrolla
              key={link.href}
              href={link.href} 
              className="hover:text-primary transition-colors hover:bg-secondary/50 px-3 py-1.5 rounded-md"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* PRAWA STRONA (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {/* Flagi Desktop */}
          <LangSwitcher />
          
          <div className="w-[1px] h-6 bg-border mx-1" />
          <ModeToggle />
          <Button className="font-semibold shadow-md ml-2">
            {t("login")}
          </Button>
        </div>

        {/* MOBILE TOGGLES (Widoczne zawsze na mobile obok burgera) */}
        <div className="flex items-center gap-2 md:hidden">
           <ModeToggle />
           <button 
            className="p-2 text-foreground hover:bg-secondary/50 rounded-md transition-colors" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* === MOBILE MENU === */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-16 left-0 right-0 bg-background border-b border-border overflow-hidden md:hidden flex flex-col z-40"
          >
            <div className="p-6 flex flex-col gap-8">
              
              {/* Flagi Mobile (Duże) */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3 text-center">Język / Language</p>
                <LangSwitcher mobile />
              </div>

              <hr className="border-border/50" />

              {/* Linki Mobile */}
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="text-lg font-medium px-4 py-3 rounded-xl hover:bg-secondary/50 border border-transparent hover:border-border/50 transition-all flex items-center justify-between"
                  >
                    {link.label}
                    <span className="text-muted-foreground text-sm">→</span>
                  </a>
                ))}
              </nav>

              <div className="mt-auto">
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