import localFont from 'next/font/local';
import { createMetadata, createStructuredData, serializeStructuredData } from '../lib/seo';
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

export const metadata = createMetadata();

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        {children}
        <script id="profile-structured-data" type="application/ld+json">
          {serializeStructuredData(createStructuredData())}
        </script>
      </body>
    </html>
  );
}
