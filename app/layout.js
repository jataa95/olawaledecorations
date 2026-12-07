import { Onest, Instrument_Serif } from "next/font/google";
import Header from "@/components/Header";
import FooterCta from "@/components/FooterCta";
import SmoothScroll from "@/components/SmoothScroll";
import OjdznCredit from "@/components/OjdznCredit";
import "./globals.css";

const onest = Onest({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-onest" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-instrument" });

const siteUrl = "https://olawaledecorations.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Olawale Decorations Ltd. | Interior & Exterior Design, Abeokuta",
    template: "%s | Olawale Decorations Ltd.",
  },
  description:
    "POP ceilings, lighting design, feature walls, kitchens, wardrobes and exterior finishing, designed and built by Olawale Decorations Ltd. in Abeokuta, Ogun State.",
  openGraph: {
    title: "Olawale Decorations Ltd.",
    description: "Interior & exterior design and build: ceilings, lighting, walls, joinery and facades.",
    images: ["/showreel/showreel.webp"],
  },
};

export const viewport = { themeColor: "#111112" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${onest.variable} ${instrument.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <FooterCta />
        <OjdznCredit from="olawaledecorations" />
      </body>
    </html>
  );
}
