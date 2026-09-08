import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PhotoKano — Fotografi Editorial Jakarta",
  description:
    "PhotoKano mengabadikan momen autentik Anda — pernikahan, potret, street photography — dengan sentuhan editorial yang hangat dan jujur.",
  keywords: ["fotografi jakarta", "fotografer pernikahan", "editorial photography", "portrait"],
  openGraph: {
    title: "PhotoKano — Fotografi Editorial Jakarta",
    description: "Mengabadikan momen autentik dengan sentuhan editorial.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter), 'Inter', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
