import { site } from '../lib/site';
import localFont from 'next/font/local';
import './globals.css';

const spaceGrotesk = localFont({
  src: '../../public/fonts/space-grotesk-latin.woff2',
  variable: '--font-space-grotesk',
  weight: '300 700',
  display: 'swap',
});
const inter = localFont({
  src: '../../public/fonts/inter-latin.woff2',
  variable: '--font-inter',
  weight: '100 900',
  display: 'swap',
});
const jetBrainsMono = localFont({
  src: '../../public/fonts/jetbrains-mono-latin.woff2',
  variable: '--font-jetbrains-mono',
  weight: '100 800',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
