import type { Metadata } from 'next';
import { JetBrains_Mono, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Averexa Global — Business Across Borders, Handled Properly',
  description:
    'Averexa Global operates registered entities in the United States, the United Kingdom, Dubai and Sri Lanka — seven practices, one accountable engagement lead.',
  openGraph: {
    title: 'Averexa Global — Business Across Borders, Handled Properly',
    description:
      'Averexa Global operates registered entities in the United States, the United Kingdom, Dubai and Sri Lanka — seven practices, one accountable engagement lead.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Averexa Global — Business Across Borders, Handled Properly',
    description:
      'Averexa Global operates registered entities in the United States, the United Kingdom, Dubai and Sri Lanka — seven practices, one accountable engagement lead.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${playfair.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-[#F5F3EE] text-[#141D1A] antialiased selection:bg-[#C85028]/15 selection:text-[#0F1C18]">
        {children}
      </body>
    </html>
  );
}
