import type { Metadata, Viewport } from 'next';
import { Public_Sans, DM_Serif_Display, Space_Mono } from 'next/font/google';
import { APP_STORE_ID, APP_STORE_URL } from '@/data/app';
import './globals.css';

const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const dmSerif = DM_Serif_Display({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
});

const DESCRIPTION =
  'A free iPhone app made for FSM citizens living under COFA. Fill out your passport application, find your I-94 record, and register to vote, then make a PDF ready to print. No iPhone? Use the web forms.';

export const metadata: Metadata = {
  metadataBase: new URL('https://cofasupport.com'),
  title: 'COFA Support | The iPhone app for FSM passport, I-94 and election forms',
  description: DESCRIPTION,
  openGraph: { title: 'COFA Support', description: DESCRIPTION, url: '/', siteName: 'COFA Support', type: 'website' },
  // Safari's Smart App Banner, only once the app is live on the App Store.
  ...(APP_STORE_URL ? { itunes: { appId: APP_STORE_ID } } : {}),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${publicSans.variable} ${dmSerif.variable} ${spaceMono.variable} ${publicSans.className}`}>{children}</body>
    </html>
  );
}
