import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Toaster } from '@/components/ui/toaster'
import { PageTracker } from '@/components/page-tracker'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: '--font-space' })

export const metadata: Metadata = {
  title: {
    default: 'NextEra | Posicionamento Estratégico & Marketing Digital',
    template: '%s | NextEra'
  },
  description: 'NextEra - Especialistas em posicionamento estratégico, tecnologia e marketing digital de alto impacto. Transformamos a sua presença digital em resultados reais.',
  keywords: ['marketing digital', 'posicionamento estratégico', 'tecnologia', 'SEO', 'branding', 'Portugal'],
  authors: [{ name: 'NextEra' }],
  creator: 'NextEra',
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://nextera.pt',
    siteName: 'NextEra',
    title: 'NextEra | Posicionamento Estratégico & Marketing Digital',
    description: 'Transformamos a sua presença digital em resultados reais.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NextEra | Marketing Digital de Alto Impacto',
    description: 'Transformamos a sua presença digital em resultados reais.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt" className="dark">
      <head>
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
        {/* Facebook Pixel */}
        {process.env.NEXT_PUBLIC_FB_PIXEL_ID && (
          <Script id="facebook-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster />
        <PageTracker />
        <Analytics />
      </body>
    </html>
  )
}
