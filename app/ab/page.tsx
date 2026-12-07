import type { Metadata } from 'next'
import { AbDashboard } from '@/components/AbDashboard'

export const metadata: Metadata = {
  title: 'A/B testing dashboard',
  robots: { index: false, follow: false },
}

export default function AbPage() {
  return <AbDashboard />
}
