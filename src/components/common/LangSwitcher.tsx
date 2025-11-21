"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useTransition } from "react";

const LANGUAGES = [
  { code: 'pl', flag: '🇵🇱', label: 'Polski' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
  { code: 'it', flag: '🇮🇹', label: 'Italiano' },
  { code: 'ro', flag: '🇷🇴', label: 'Română' },
  { code: 'cs', flag: '🇨🇿', label: 'Čeština' },
];

export function LangSwitcher({ mobile = false }: { mobile?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const changeLang = (newLocale: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className={cn(
      "flex items-center gap-1",
      mobile ? "flex-wrap justify-center gap-3" : "bg-background/50 backdrop-blur border border-input rounded-full p-1"
    )}>
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          disabled={isPending}
          onClick={() => changeLang(lang.code)}
          className={cn(
            "flex items-center justify-center transition-all rounded-full",
            // Style dla Desktop
            !mobile && "w-7 h-7 text-sm hover:bg-secondary hover:scale-110",
            !mobile && locale === lang.code && "bg-primary text-primary-foreground shadow-sm scale-110",
            // Style dla Mobile (większe)
            mobile && "w-10 h-10 text-2xl border border-border bg-card",
            mobile && locale === lang.code && "ring-2 ring-primary border-primary"
          )}
          title={lang.label}
        >
          {lang.flag}
        </button>
      ))}
    </div>
  );
}