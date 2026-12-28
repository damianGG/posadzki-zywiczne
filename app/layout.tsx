import { MobileContact } from "@/components/mobile-contact";
import { LeadEntry } from "@/components/lead-entry";
import "./globals.css";
import "./brand.css";
import "./services.css";
import "./motion.css";
import { Footer1 } from "@/blocks/footer/footer1";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import Script from "next/script";
import { Header2 } from "@/blocks/header/header2";
import {
  getLocalBusinessSchema,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/structured-data";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site-config";

// Only disable the direct GA4 tag after verifying the GTM container owns GA4 and conversion events.
const gaManagedByGtm = process.env.GA4_MANAGED_BY_GTM === "true";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION;
const defaultTitle = "Posadzki żywiczne – wykonawca, realizacje i wycena";
const homeBannerUrl = absoluteUrl("/garaz/garaz-zywica-2.jpg");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: defaultTitle,
  description: SITE_DESCRIPTION,
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
  openGraph: {
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: homeBannerUrl,
        width: 1200,
        height: 630,
        alt: "Posadzki Żywiczne - Profesjonalne Usługi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [homeBannerUrl],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();
  const localBusinessSchema = getLocalBusinessSchema();

  return (
    <html lang="pl">
      <head>
        <meta name="google-site-verification" content="ace_3QdAQPGi-d0Su1tT0BZZXdGGGCA1UQn3CbKF7uw" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@graph": localBusinessSchema.map(({ "@context": _context, ...schema }) => schema),
            }),
          }}
        />
      </head>

      <GoogleTagManager gtmId="GTM-T2FBHCCN" />

      {!gaManagedByGtm && <>
      <Script
        id="google-analytics-script"
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-3R2704QQY2"
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3R2704QQY2');
            window.trackCompanyContact = function(event, service) {
              gtag('event', event === 'quote_confirmed' ? 'generate_lead' : event, {
                send_to: 'G-3R2704QQY2',
                ...(service ? { service: service } : {})
              });
            };
          `,
        }}
      />

      </>}

      <Script
        id="clarity-script"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "pcuspvg0dc");
          `,
        }}
      />

      <body className="font-sans">
        <a href="#page-content" className="skip-link">Przejdź do treści</a>
        <LeadEntry />
        <Header2 />
        <div id="page-content" tabIndex={-1} className="outline-none scroll-mt-24">{children}</div>
        <SpeedInsights />
        <Analytics />
        <Footer1 />
        <MobileContact />
      </body>
    </html>
  );
}
