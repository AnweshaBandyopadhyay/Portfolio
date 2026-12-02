import { Anton, Caveat, Cormorant_Garamond, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import Loader from "@/Components/Loader";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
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

const description =
  "Anwesha Bandyopadhyay is a frontend developer in Kolkata building production apps with React Native, React and Next.js.";

export const metadata = {
  title: "Anwesha Bandyopadhyay | Frontend Developer",
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Anwesha Bandyopadhyay | Frontend Developer",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${cormorant.variable} ${dmSans.variable} ${plexMono.variable}`}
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
