import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID

export const metadata: Metadata = {
  title: 'Nectar Marketing Digital — Fale com um especialista',
  description:
    'Transforme sua empresa com estratégias de marketing digital que geram resultados reais. Fale agora com um especialista da Nectar.',
  robots: 'noindex, nofollow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head />
      <body>
        {children}
        {GADS_ID && GADS_ID !== 'AW-XXXXXXXXXX' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GADS_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
