import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARUNIKA — Eky Bryan Ramadhana | Portofolio Akademik",
  description:
    "Portofolio akademik ARUNIKA milik Eky Bryan Ramadhana yang memuat catatan pendidikan, pengalaman, serta proyek Web Development, IoT, dan Robotika.",
  keywords: [
    "ARUNIKA",
    "Eky Bryan Ramadhana",
    "Portofolio Akademik",
    "IoT",
    "Robotics",
    "Web Development",
    "SENSCRO",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F4EBDD] text-[#36251D] font-sans selection:bg-[#A47A42]/25 selection:text-[#36251D]">
        {children}
      </body>
    </html>
  );
}
