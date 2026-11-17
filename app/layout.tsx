import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Script from "next/script";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyContactBar } from "@/components/StickyContactBar";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { IntroSplash } from "@/components/IntroSplash";
import { JsonLd } from "@/components/JsonLd";
import { realEstateAgentSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL, BRAND_NAME, TAGLINE } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} | ${TAGLINE}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Tattvam Urban Realty offers transparent property consultation, investment advisory and loan assistance — personal, end-to-end guidance for every real estate decision.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <link rel="preload" as="image" href="/logo.png" fetchPriority="high" />
        <JsonLd data={[realEstateAgentSchema(), websiteSchema()]} />

        {gaId && (
          <>
            <Script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {gtmId && (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
      </head>
      <body className="flex min-h-screen flex-col bg-brand-ivory font-sans text-brand-ink">
        <IntroSplash />
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          <CustomCursor />
          <a
            href="#main"
            className="fixed left-4 top-4 z-[1000] -translate-y-20 rounded-sm bg-brand-charcoal px-5 py-3 text-white transition-transform focus:translate-y-0"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main" className="flex-1 pt-[84px]">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <StickyContactBar />
        </MotionConfig>
      </body>
    </html>
  );
}
