import type React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/utils/smooth-scroll';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ajay Adhikari - Project Manager & Digital Leader',
  description:
    'Executive-level portfolio showcasing strategic project management, digital transformation, and organizational leadership.',
  openGraph: {
    title: 'Ajay Adhikari - Project Manager & Digital Leader',
    description:
      'Executive-level portfolio showcasing strategic project management and organizational leadership.',
    url: 'https://ajay-adhikari.com',
    siteName: 'Ajay Adhikari',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ajay Adhikari - Project Manager',
  },
  generator: 'v0.app',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#fafafa',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className={`${inter.className} antialiased`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
