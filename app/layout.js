import { Sora, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const display = Sora({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://shihabratul-ads.netlify.app'),
  title: {
    default: 'Shihab Sharar Ratul | Google Ads Specialist Portfolio',
    template: '%s | Shihab Sharar Ratul',
  },
  description:
    'Google Ads Specialist for local service businesses. I help local businesses get more phone calls, leads, and paying clients while lowering ad cost.',
  keywords: [
    'Google Ads Specialist',
    'PPC Expert',
    'Local Service Ads',
    'Google Ads Management',
    'Lead Generation',
    'Shihab Sharar Ratul',
  ],
  authors: [{ name: 'Shihab Sharar Ratul' }],
  openGraph: {
    title: 'Shihab Sharar Ratul | Google Ads Specialist Portfolio',
    description:
      'Google Ads Specialist for local service businesses. Proven case studies in lead generation, cost-per-lead reduction, and revenue growth.',
    url: 'https://shihabratul-ads.netlify.app',
    siteName: 'Shihab Sharar Ratul Portfolio',
    images: ['/images/hero.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shihab Sharar Ratul | Google Ads Specialist Portfolio',
    description:
      'Google Ads Specialist for local service businesses. Proven case studies in lead generation and revenue growth.',
    images: ['/images/hero.png'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body grain">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
