import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.domiermahan.com"),
  title: { default: "دومیر ماهان پارس | پروفیل‌های فیبر کربن", template: "%s | دومیر ماهان پارس" },
  description: "دومیر ماهان پارس؛ تولیدکننده پروفیل‌های فیبر کربن با وزن کم، استحکام کششی بالا و نسبت استحکام به وزن ممتاز.",
  applicationName: "DOMIER",
  openGraph: { title: "DOMIER | دومیر ماهان پارس", description: "پروفیل‌های مهندسی فیبر کربن", locale: "fa_IR", type: "website" },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#f7f6f3", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body><Navbar /><main>{children}</main><Footer /></body></html>;
}