import { site } from '../lib/site';
import localFont from 'next/font/local';
import {
  createMetadata,
  createStructuredData,
  productionOrigin,
  serializeStructuredData,
} from '../lib/seo';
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
      <head>
        {!productionOrigin() && (
          <>
            {/* Keep image paths local; Metadata API would synthesize localhost absolute URLs here. */}
            <meta property="og:image" content={site.socialImage.path} />
            <meta property="og:image:width" content={String(site.socialImage.width)} />
            <meta property="og:image:height" content={String(site.socialImage.height)} />
            <meta property="og:image:type" content="image/png" />
            <meta property="og:image:alt" content={site.socialImage.alt} />
            <meta name="twitter:image" content={site.socialImage.path} />
            <meta name="twitter:image:alt" content={site.socialImage.alt} />
          </>
        )}
      </head>
      <body>
        {children}
        <script id="profile-structured-data" type="application/ld+json">
          {serializeStructuredData(createStructuredData())}
        </script>
      </body>
    </html>
  );
}
