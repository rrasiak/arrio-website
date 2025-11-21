import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // Lista wszystkich języków
  locales: ['pl', 'en', 'de', 'fr', 'it', 'ro', 'cs'],
  
  // Domyślny język
  defaultLocale: 'pl',
  
  // Zawsze dodawaj prefix (np. /pl/contact)
  localePrefix: 'always'
});

// Eksportujemy narzędzia nawigacji oparte DOKŁADNIE na tej konfiguracji
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);