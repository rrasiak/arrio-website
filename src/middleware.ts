import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);
 
export const config = {
  // Matcher: To wyrażenie regularne mówi:
  // "Obsługuj stronę główną '/' ORAZ wszystko co zaczyna się od języka (np. /pl, /en...)"
  // To zapobiegnie blokowaniu podstron jak /pl/contact
  matcher: [
    '/', 
    '/(pl|en|de|fr|it|ro|cs)/:path*'
  ]
};