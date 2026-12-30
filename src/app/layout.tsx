import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import '../styles/globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import GuidedTour from '@/components/GuidedTour'
import { SHARE_IMAGE } from '@/data/share'



const openSans = localFont({
  src: [
    { path: '../fonts/open-sans-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/open-sans-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/open-sans-400-italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/open-sans-600-italic.woff2', weight: '600', style: 'italic' },
  ],
  variable: '--font-open-sans',
  display: 'swap',
})

const robotoSlab = localFont({
  src: [
    { path: '../fonts/roboto-slab-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/roboto-slab-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-roboto-slab',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Stefan',
  description: 'Discover custom-made digital artworks with Stefan, your freelance web designer and developer from West Friesland. Specialist in responsive design and master of HTML, CSS, and JavaScript.',
  keywords: 'freelance web designer, web developer, responsive web design, HTML, CSS, JavaScript, digital art, Stefan, custom websites, Netherlands, West Friesland',
  openGraph: {
    title: 'Home - Stefan',
    description: 'Technical Researcher',
    images: [SHARE_IMAGE],
    url: 'https://stefan.gift/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home - Stefan',
    description: 'Technical Researcher',
    images: [SHARE_IMAGE],
  },
   icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fontawesome-all.min.css" />
          <link rel="canonical" href="https://stefan.gift/" />
        <link rel="alternate" hrefLang="en" href="https://stefan.gift" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${openSans.variable} ${robotoSlab.variable} is-preload dark:bg-gray-900 dark:text-gray-100`}>
        <ThemeProvider>
          {children}
          <GuidedTour />
        </ThemeProvider>
        <Script
          id="remove-preload-class"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                function removePreload() {
                  setTimeout(function () {
                    document.body.classList.remove('is-preload');
                  }, 100);
                }
                // This script runs after hydration, which can be after the
                // 'load' event has already fired (e.g. fully cached page),
                // in which case a 'load' listener would never fire.
                if (document.readyState === 'complete') {
                  removePreload();
                } else {
                  window.addEventListener('load', removePreload);
                }
              })();
            `
          }}
        />
        <Script
          id="load-legacy-scripts"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var scripts = [
                  "/js/jquery.min.js",
                  "/js/browser.min.js",
                  "/js/breakpoints.min.js",
                  "/js/util.js",
                  "/js/main.js"
                ];

                function loadSequentially(index) {
                  if (index >= scripts.length) return;
                  var script = document.createElement("script");
                  script.src = scripts[index];
                  script.async = false;
                  script.onload = function () {
                    loadSequentially(index + 1);
                  };
                  document.body.appendChild(script);
                }

                loadSequentially(0);
              })();
            `
          }}
        />
      </body>
    </html>
  )
}
