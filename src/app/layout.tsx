import type { Metadata, Viewport } from "next";
import { Amiri, Aref_Ruqaa, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri"
});

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-naskh"
});

const ruqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-ruqaa"
});

export const metadata: Metadata = {
  title: "دعوة زفاف ريان وبيان",
  description: "نتشرف بحضوركم حفل زفاف ريان وبيان",
  openGraph: {
    title: "دعوة زفاف ريان وبيان",
    description: "نتشرف بحضوركم حفل زفاف ريان وبيان",
    type: "website",
    locale: "ar_JO"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#F8F3EE"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${naskh.variable} ${ruqaa.variable}`}>
      <body>{children}</body>
    </html>
  );
}
