import type { Metadata } from "next";
import { Vazirmatn, Manrope, Caveat } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "طاها حسین‌پور · طراح ارشد تعویق",
  description:
    "پرتفولیوی طاها حسین‌پور، پادشاه تعویق. ۱۴ پروژه شروع‌شده، ۰ پروژه‌ی تموم‌شده. یه سایت شوخی.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazir.variable} ${manrope.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
