import { Archivo, DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import OjdznCredit from "@/components/OjdznCredit";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ClickTracker from "@/components/ClickTracker";
import JsonLd from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl } from "@/lib/url";
import { pageMeta } from "@/lib/meta";
import { businessSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-archivo" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm" });

const description =
  "POP ceilings, lighting design, feature walls, kitchens, wardrobes and exterior finishing, designed and built by Olawale Decorations Ltd. in Lagos, Nigeria.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Olawale Decorations Ltd. | Interior & Exterior Design, Lagos",
    template: "%s | Olawale Decorations Ltd.",
  },
  applicationName: "Olawale Decorations",
  keywords: ["POP ceiling Lagos", "interior decoration Lagos", "false ceiling", "lighting design", "feature wall", "kitchen cabinets Lagos", "wardrobes", "exterior finishing", "Olawale Decorations"],
  ...pageMeta({ description, path: "/" }),
  formatDetection: { telephone: true },
};

export const viewport = { themeColor: "#f8f7f3", colorScheme: "light" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${dm.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the home-page intro runs: first
            visit this session, home page, and motion allowed. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==="/"&&!sessionStorage.getItem("od-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.loading="1";history.scrollRestoration="manual";scrollTo(0,0)}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <OjdznCredit from="olawaledecorations" />
        <WhatsAppFloat />
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <ClickTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
