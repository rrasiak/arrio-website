import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['pl', 'en', 'de', 'fr', 'it', 'ro', 'cs'],
  
  // To decyduje, jaki język wchodzi, gdy nie ma go w URL
  defaultLocale: 'pl', 
  
  localePrefix: 'always'
});

export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);