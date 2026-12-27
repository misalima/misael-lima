import type { Metadata } from "next"
import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google"
import { BackToTop } from "@/components/layout/back-to-top"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { ScrollSetup } from "@/components/layout/scroll-setup"
import { SkipLink } from "@/components/layout/skip-link"
import { JsonLd } from "@/components/seo/json-ld"
import { LocaleProvider } from "@/i18n/provider"
import { SITE_MEDIA } from "@/config/assets"
import { SITE } from "@/config/site"
import "./globals.css"

const sans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
})

const display = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
})

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
    images: [
      {
        url: SITE_MEDIA.ogImage,
        width: 1200,
        height: 630,
        alt: SITE.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [SITE_MEDIA.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{history.scrollRestoration="manual";var n=performance.getEntriesByType("navigation")[0];var r=n&&n.type==="reload";if(r&&!location.hash){scrollTo(0,0)}else if(!location.hash){scrollTo(0,0)}}catch(e){}})();`,
          }}
        />
        <LocaleProvider>
          <ScrollSetup />
          <SkipLink />
          <JsonLd />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </LocaleProvider>
      </body>
    </html>
  )
}
