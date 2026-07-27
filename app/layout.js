import { Geist, Geist_Mono, Baloo_2, Dancing_Script } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/ui/Cursor";
import { SITE_URL } from '@/lib/siteConfig';
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Vansh Malik | Software Engineer',
    template: '%s | Vansh Malik',
  },
  description:
    'Final-year B.Tech CSE student building production-ready full-stack and AI-powered web applications. Open to opportunities.',
  keywords: [
    'Vansh Malik',
    'Software Engineer',
    'Full Stack Developer',
    'MERN Stack',
    'Next.js Developer',
    'React Developer',
    'Node.js',
    'AI Systems',
    'Portfolio',
    'India',
  ],
  authors: [{ name: 'Vansh Malik', url: SITE_URL }],
  creator: 'Vansh Malik',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Vansh Malik',
    title: 'Vansh Malik | Software Engineer',
    description:
      'Final-year B.Tech CSE student building production-ready full-stack and AI-powered web applications. Open to opportunities.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Vansh Malik | Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vansh Malik | Software Engineer',
    description:
      'Final-year B.Tech CSE student building production-ready full-stack and AI-powered web applications. Open to opportunities.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/favicons/logo-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicons/logo-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicons/logo-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicons/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/favicons/logo-apple.png' },
      { url: '/favicons/logo-180.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/favicons/logo-192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/favicons/logo-512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/favicons/manifest.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${baloo.variable} ${dancing.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${baloo.variable} ${dancing.variable} h-full antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Vansh Malik',
              url: SITE_URL,
              email: 'vanshmalik.id@gmail.com',
              jobTitle: 'Full Stack Developer',
              sameAs: [
                'https://github.com/vanshmalik1983',
              ],
            }),
          }}
        />
        <Cursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
