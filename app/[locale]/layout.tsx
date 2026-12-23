import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Inter_Tight, Libre_Baskerville, IBM_Plex_Sans_Arabic, Noto_Naskh_Arabic } from 'next/font/google';
import '../globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const locales = ['ar', 'fr'];

// Free equivalents of the reference type system:
// neo-grotesk sans for UI/headings, Baskerville serif for small accents,
// and Arabic-capable faces for the ar locale.
const sans = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans',
  display: 'swap',
});
const serif = Libre_Baskerville({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-arabic',
  display: 'swap',
});
const arabicSerif = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500'],
  variable: '--font-arabic-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Haithem Fourniture | هيثم للمفروشات — Mobilier de luxe en Algérie',
  description: 'أثاث فاخر مصنوع بعناية للمنازل الجزائرية | Mobilier de luxe artisanal — Livraison dans toute l\'Algérie',
  openGraph: {
    title: 'Haithem Fourniture — هيثم للمفروشات',
    description: 'الأناقة على مقاسك | L\'élégance taillée pour vous',
    images: ['/og-image.jpg'],
    locale: 'ar_DZ',
    type: 'website',
  },
};

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale)) notFound();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${sans.variable} ${serif.variable} ${arabic.variable} ${arabicSerif.variable}`}
    >
      <body className="bg-white text-ink antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navigation />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
