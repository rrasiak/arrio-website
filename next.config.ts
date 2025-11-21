import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

// Tworzymy plugin wskazując na nasz plik konfiguracyjny
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  /* Opcje configu */
};

// Eksportujemy config owinięty w plugin
export default withNextIntl(nextConfig);