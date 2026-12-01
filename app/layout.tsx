import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { about } from '@/lib/content';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import Cursor from '@/components/site/Cursor';
import SmoothScroll from '@/components/site/SmoothScroll';
import Preloader from '@/components/site/Preloader';

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: `${about.name} — Portfolio`, template: `%s — ${about.name}` },
  description: about.tagline,
  authors: [{ name: about.name }],
  openGraph: { title: `${about.name} — Portfolio`, description: about.tagline, type: 'website' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F3F1EC',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Skip the intro before first paint for returning visitors. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-done')}catch(e){}",
          }}
        />
      </head>
      <body className="grain min-h-screen">
        <Preloader />
        <SmoothScroll />
        <Cursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
