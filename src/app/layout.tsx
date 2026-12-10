
import type { Metadata } from "next";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),

  applicationName: "El Sawy",

  title: {
    default: "الساوي لنقل الأثاث | نقل عفش ورفع أثاث بالمنيا",
    template: "%s | الساوي لنقل الأثاث",
  },

  description:
    "الساوي لنقل الأثاث تقدم خدمات نقل ورفع وتنزيل وتغليف الأثاث داخل محافظة المنيا، في بني مزار ومغاغة. تواصل مع الفرع المناسب واحجز خدمتك.",

  keywords: [
    "الساوي لنقل الأثاث",
    "El Sawy",
    "نقل عفش المنيا",
    "شركة نقل أثاث بالمنيا",
    "نقل عفش بني مزار",
    "نقل عفش مغاغة",
    "ونش رفع أثاث المنيا",
    "تغليف الأثاث",
    "فك وتركيب الأثاث",
  ],

  robots: {
    index: true,
    follow: true,
  },

  ...(siteUrl
    ? {
        openGraph: {
          type: "website",
          locale: "ar_EG",
          url: siteUrl,
          siteName: "الساوي لنقل الأثاث",
          title: "الساوي لنقل الأثاث | نقل عفش بالمنيا",
          description:
            "خدمات نقل ورفع وتغليف الأثاث داخل محافظة المنيا، في بني مزار ومغاغة.",
          images: [
            {
              url: "/images/company-image-01.webp",
              alt: "شعار الساوي لنقل الأثاث",
            },
          ],
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${ibmPlexSansArabic.variable}`}>
        {children}
      </body>
    </html>
  );
}
