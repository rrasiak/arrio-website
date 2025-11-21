"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// Używamy "React.ComponentProps", żeby automatycznie pobrać typy z biblioteki.
// Dzięki temu nie musimy importować ręcznie żadnych plików, które mogą zniknąć.
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}