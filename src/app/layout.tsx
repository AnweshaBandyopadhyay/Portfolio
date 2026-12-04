import {
  Caveat,
  Cormorant_Garamond,
  DM_Sans,
  IBM_Plex_Mono,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Loader from "@/Components/Loader";
import "./globals.css";

const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
});

// Chapter 02 (Selected work) uses its own type: Inter and JetBrains Mono.
// Not preloaded, since they're only needed further down the page.
const inter = Inter({ weight: ["300", "400", "500"], subsets: ["latin"], variable: "--font-inter", preload: false });
const jetbrains = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-jetbrains", preload: false });

const description =
  "Anwesha Bandyopadhyay is a frontend developer in Kolkata building production apps with React Native, React and Next.js.";

export const metadata: Metadata = {
  title: "Anwesha Bandyopadhyay | Frontend Developer",
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Anwesha Bandyopadhyay | Frontend Developer",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${caveat.variable} ${cormorant.variable} ${dmSans.variable} ${plexMono.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="paper-grain">
        <noscript>
          <style>{"#site-loader{display:none}"}</style>
        </noscript>
        <Loader />
        {children}
      </body>
    </html>
  );
}
