import { ImageResponse } from 'next/og'
import { services } from '@/lib/content'
import { getService } from '@/lib/services'

export const alt = 'Zephra AI capability'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const svc = getService((await params).slug)
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'radial-gradient(circle at 85% 10%, #0e4a43 0%, #0b141b 55%)',
          color: '#f4f7f8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, fontWeight: 700 }}>
          zephra<span style={{ color: '#00c4a1', fontSize: 28, marginLeft: 6 }}>AI</span>
          <span style={{ color: '#8196a2', fontSize: 24, marginLeft: 24 }}>
            Step {svc?.stepData.n} of 06 · {svc?.stepData.tagline}
          </span>
        </div>
        <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1040 }}>{svc?.h1}</div>
        <div style={{ display: 'flex', gap: 32, fontSize: 26, color: '#00c4a1', fontWeight: 700 }}>
          <span>Book a 30-minute demo</span>
          <span style={{ color: '#b5c4ce' }}>zephraai.com</span>
        </div>
      </div>
    ),
    size,
  )
}
