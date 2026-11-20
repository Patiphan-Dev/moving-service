import type { Metadata } from "next";
import { Noto_Sans_Thai, IBM_Plex_Sans_Thai } from "next/font/google";
import { BRAND } from "@/lib/site";
import "./globals.css";

const notoThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.nameTh} | ${BRAND.tagline}`,
  description:
    "รับขนย้ายบ้าน คอนโด สำนักงาน ถอดประกอบเฟอร์นิเจอร์ และเหมารถ 6 ล้อ/10 ล้อข้ามจังหวัด ราคาเริ่มต้นกระบะ 1,290 บาท คุ้มครองของเสียหายทุกงาน",
  keywords: [
    "ขนย้ายบ้าน",
    "ขนย้ายคอนโด",
    "ขนย้ายสำนักงาน",
    "รถ 6 ล้อ",
    "ขนส่งเหมาคัน",
    "ขนย้ายเปียโน",
    "รถรับจ้างขนของ กรุงเทพ",
  ],
  openGraph: {
    title: `${BRAND.nameTh} | ${BRAND.tagline}`,
    description:
      "ขนย้ายบ้าน คอนโด สำนักงาน ทีมยกและรถของบริษัทเอง ราคาเหมารวมแจ้งก่อนขน",
    type: "website",
    locale: "th_TH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="th"
      className={`${notoThai.variable} ${plexThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">{children}</body>
    </html>
  );
}
