import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Hassaan Iqbal, full-stack developer";
const description = "Full-stack developer in Islamabad. See BloodLink and ShopSmart, two web apps that are live and open to try.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: title, template: "%s | Hassaan Iqbal" },
  description,
  openGraph: { type: "website", siteName: "Hassaan Iqbal", url: "/", title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0b0f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={onest.variable}>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
