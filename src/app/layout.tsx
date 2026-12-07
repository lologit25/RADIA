import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Cursor } from "@/components/site/Cursor";
import { Loader } from "@/components/site/Loader";
import { Motion } from "@/components/site/Motion";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const SITE_URL = "https://paoloperezramos.netlify.app";
const TITLE = "Paolo Pérez Ramos — Redactor creativo";
const DESCRIPTION =
  "Portafolio de Paolo Pérez Ramos, redactor creativo en Publicis Ímpetu, Montevideo. Campañas para Pepsi, Pilsen, FIAT, Tigo Paraguay e INAVI.";

export const metadata: Metadata = {
  // Link previews (LinkedIn, WhatsApp, X...) use og.png, the same "paolo" wordmark as the page footer.
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Paolo Pérez Ramos",
    title: TITLE,
    description: DESCRIPTION,
    locale: "es_UY",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "paolo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  title: {
    default: TITLE,
    template: "%s — Paolo Pérez Ramos",
  },
  description: DESCRIPTION,
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{var l=localStorage.getItem('lang');if(l==='en'||l==='es')document.documentElement.lang=l}catch(e){}",
          }}
        />
      </head>
      <body>
        <div className="progress" data-progress aria-hidden="true" />
        <Motion />
        {children}
        <Cursor />
        <Loader />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
