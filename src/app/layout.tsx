
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "El Sawy | خدمات نقل ورفع الأثاث بالمنيا",
    template: "%s | El Sawy",
  },
  description:
    "El Sawy تقدم خدمات نقل ورفع وتنزيل الأثاث باحترافية داخل محافظة المنيا. تواصل معنا واحجز خدمتك.",
  keywords: [
    "El Sawy",
    "نقل أثاث المنيا",
    "رفع أثاث",
    "تنزيل أثاث",
    "نقل عفش المنيا",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
