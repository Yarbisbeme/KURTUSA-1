import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import { StoreProvider } from '@/context/StoreContext';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kurt USA — Demanet Bite Suits & K9 Training Gear',
  description:
    "Protection gear cut and stitched by hand in San Antonio for decoys, trainers and working K9 units — from a puppy's first tug to a full PSA suit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
