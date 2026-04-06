import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Painel Admin — Nectar Marketing Digital',
  robots: 'noindex, nofollow',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
