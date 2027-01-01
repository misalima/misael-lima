import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Geist, Geist_Mono, IBM_Plex_Sans } from "next/font/google"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/next"
import { BackToTop } from "@/components/layout/back-to-top"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { ScrollSetup } from "@/components/layout/scroll-setup"
import { SkipLink } from "@/components/layout/skip-link"
import { JsonLd } from "@/components/seo/json-ld"
import { SITE, siteDescription } from "@/config/site"
import { LOCALES, isLocale, type Locale } from "@/i18n/config"
import { LocaleProvider } from "@/i18n/provider"
import { htmlLang, ogLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import "../globals.css"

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

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  const locale = raw as Locale
  const meta = buildPageMetadata({
    locale,
    description: siteDescription(locale),
    path: "/",
  })

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: SITE.title,
      template: `%s | ${SITE.name}`,
    },
    description: meta.description,
    alternates: meta.alternates,
    openGraph: {
      ...meta.openGraph,
      locale: ogLocale(locale),
    },
    twitter: meta.twitter,
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: "/favicon.svg",
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale

  return (
    <html lang={htmlLang(locale)} suppressHydrationWarning className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`(function(){try{history.scrollRestoration="manual";if(!location.hash)scrollTo(0,0)}catch(e){}})();`}
        </Script>
        <LocaleProvider locale={locale}>
          <ScrollSetup />
          <SkipLink />
          <JsonLd />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  )
}
