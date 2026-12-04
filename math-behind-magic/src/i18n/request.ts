import { getRequestConfig } from 'next-intl/server';
import { locales } from '@/config/i18n';
import { notFound } from 'next/navigation';

export default getRequestConfig(async ({ requestLocale }) => {
  // Next.js 15 uyumlu locale alma yöntemi
  let locale = await requestLocale;

  // Locale yoksa veya geçersizse varsayılana dön
  if (!locale || !locales.includes(locale as any)) {
    locale = 'tr'; // veya notFound() kullanabilirsin
  }

  return {
    locale,
    // DÜZELTİLDİ: src/messages klasörünü işaret eden @ alias'ı kullanıldı
    messages: (await import(`@/messages/${locale}.json`)).default
  };
});