import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Happy Phone - Доставка посылок',
  description:
    'Быстрое и удобное оформление доставки посылок в 3 шага. История ваших заявок с возможностью отслеживания.',
  keywords: 'доставка, посылки, логистика, форма',
  authors: [{ name: 'Happy Phone' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="color-scheme" content="light" />
      </head>
      <body 
        className="antialiased bg-white text-gray-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
