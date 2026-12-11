import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const title = "Vishakha Ahirwar | Software Developer";
const description =
  "Portfolio of Vishakha Ahirwar, a Computer Science student and MERN stack / frontend developer open to internships and entry-level roles.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Vishakha Ahirwar", "Software Developer", "MERN Stack", "Frontend Developer"],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
