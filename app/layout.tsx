import type { Metadata } from 'next';
import { Manrope, Newsreader } from 'next/font/google';
import './globals.css';
import './color-overrides.css';

const manrope = Manrope({ variable: '--font-manrope', subsets: ['latin'] });
const newsreader = Newsreader({ variable: '--font-newsreader', subsets: ['latin'] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Romeo Pabellan — System Developer',
  description: 'Romeo Montes Pabellan is a system developer from Cagayan de Oro building clear, reliable web systems, mobile experiences, and games.',
  openGraph: {
    title: 'Romeo Pabellan — System Developer',
    description: 'Clear systems, human interfaces, and practical software by Romeo Montes Pabellan.',
    images: [{ url: '/og.png', width: 1730, height: 909, alt: 'Romeo Pabellan — System Developer Professional Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Romeo Pabellan — System Developer',
    description: 'Clear systems, human interfaces, and practical software by Romeo Montes Pabellan.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${manrope.variable} ${newsreader.variable}`}>{children}</body></html>;
}
