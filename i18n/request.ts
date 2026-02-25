import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';

export const locales = ['en', 'zh'];

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Default to 'en' if locale is not provided or invalid to prevent 404s
  if (!locale || !locales.includes(locale as string)) {
    locale = 'en';
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
