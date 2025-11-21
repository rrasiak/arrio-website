import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing'; // Importujemy konfigurację
 
export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;

  // Sprawdzamy, czy język jest na liście z pliku routing.ts
  // @ts-ignore
  if (!locale || !routing.locales.includes(locale)) {
    locale = routing.defaultLocale;
  }
 
  try {
    const messages = (await import(`../../messages/${locale}.json`)).default;
    return { locale, messages };
  } catch (error) {
    console.error(`❌ Nie znaleziono tłumaczeń dla: ${locale}`);
    return { locale, messages: {} };
  }
});