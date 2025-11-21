import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css"; // Import stylów globalnych (jeden poziom w górę do folderu app)
import { cn } from "@/lib/utils";
// Upewnij się, że plik nazywa się theme-provider.tsx w folderze components/providers
import { ThemeProvider } from "@/components/providers/theme-provider"; 
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arrio | System Operacyjny",
  description: "Nowoczesna platforma dla edukacji i logistyki.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative overflow-x-hidden", 
          inter.className
        )}
      >
        {/* === TŁO (Siatka + Glow) === */}
        <div className="fixed inset-0 z-[-1] bg-grid-pattern opacity-[0.04] pointer-events-none" />
        <div className="fixed top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none z-[-1]" />

        {/* === PROVIDERY === */}
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}