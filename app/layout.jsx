import './globals.css';
import Script from 'next/script';
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactClickTracker from '../components/ContactClickTracker';
import PwaRegister from '../components/PwaRegister';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

// Google Analytics 4 Measurement ID
const GA_ID = 'G-9DEPFJ6916';

export const metadata = {
  title: {
    default: 'Connector Selection Guides: High-Speed, Automotive & Cable Harness',
    template: '%s',
  },
  description:
    'Practical engineering guides for hardware engineers — connector selection, high-speed signal integrity, automotive, EV, FFC/FPC, AI server interconnects, and cable harness design.',
  metadataBase: new URL('https://connectorselection.com'),
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  appleWebApp: { capable: true, title: 'Connector Selection', statusBarStyle: 'default' },
};

export const viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <head>
        {/* Bing Webmaster Tools verification */}
        <meta name="msvalidate.01" content="4E91EAE86E95F01D2BA34C42F746B962" />

        {/* Site name for Google results */}
        <meta property="og:site_name" content="Connector Selection" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Connector Selection', alternateName: 'connectorselection.com', url: 'https://connectorselection.com/' }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Connector Selection', url: 'https://connectorselection.com/', logo: 'https://connectorselection.com/logo.png' }) }} />

        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "z95h5szmr7");
          `}
        </Script>

        {/* Microsoft Advertising UET tag (conversion tracking for Microsoft Ads) */}
        <Script id="uet-init" strategy="afterInteractive">
          {`
            (function(w, d, t, u, o) {
              w[u] = w[u] || [], o.ts = (new Date).getTime();
              var n = d.createElement(t);
              n.src = "https://bat.bing.net/bat.js?ti=" + o.ti + ("uetq" != u ? "&q=" + u : ""),
              n.async = 1, n.onload = n.onreadystatechange = function() {
                var s = this.readyState;
                s && "loaded" !== s && "complete" !== s ||
                (o.q = w[u], w[u] = new UET(o), w[u].push("pageLoad"),
                n.onload = n.onreadystatechange = null)
              };
              var i = d.getElementsByTagName(t)[0];
              i.parentNode.insertBefore(n, i);
            })(window, document, "script", "uetq", {
              ti: "187286945",
              enableAutoSpaTracking: true
            });
          `}
        </Script>
      </head>
      <body>
        <ContactClickTracker />
        <PwaRegister />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}