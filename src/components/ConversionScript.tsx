'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export default function ConversionScript() {
  useEffect(() => {
    const gadsId = process.env.NEXT_PUBLIC_GADS_ID
    const label = process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL

    if (
      typeof window !== 'undefined' &&
      window.gtag &&
      gadsId &&
      gadsId !== 'AW-XXXXXXXXXX' &&
      label &&
      label !== 'XXXXXXXXXXX'
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${gadsId}/${label}`,
        value: 1.0,
        currency: 'BRL',
      })
    }
  }, [])

  return null
}
