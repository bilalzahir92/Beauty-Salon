import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import {
  BUSINESS_NAME,
  PHONE_DISPLAY,
} from "@/lib/data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anumz Beauty Salon | Ladies Beauty Salon",
  description:
    "Anumz Beauty Salon offers a refined beauty experience with professional hair, makeup, skincare and beauty services.",
  keywords: [
    "beauty salon",
    "ladies salon",
    "bridal makeup",
    "hair styling",
    "facial skincare",
    "Anumz Beauty Salon",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BUSINESS_NAME,
    locale: "en_AU",
    title: "Anumz Beauty Salon | Ladies Beauty Salon",
    description:
      "A refined beauty experience — hair, makeup, skincare, nails and bridal beauty services.",
    images: [
      {
        url: "/images/og.jpg",
        width: 1920,
        height: 1280,
        alt: "Anumz Beauty Salon — beauty artistry",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f3",
  width: "device-width",
  initialScale: 1,
};

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function toSpec(days: string[], opens: string, closes: string) {
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days,
    opens,
    closes,
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: BUSINESS_NAME,
  description:
    "Ladies beauty salon offering hair styling, makeup, skincare, nails and beauty care services.",
  telephone: PHONE_DISPLAY,
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Example Street",
    addressLocality: "Melbourne",
    postalCode: "3000",
    addressCountry: "AU",
  },
  openingHoursSpecification: [
    toSpec(DAYS, "00:00", "09:00"),
    toSpec(DAYS, "12:00", "23:59"),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        {/* Runs before first paint: every full reload starts from the top,
            regardless of where the previous session was scrolled. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'if("scrollRestoration" in window.history){window.history.scrollRestoration="manual";}window.scrollTo(0,0);',
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
