import { ImageResponse } from 'next/og'

export const alt = 'Zephra AI, the AI marketing platform that drives better marketing ROI'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: '#00c4a1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f1923', fontSize: 34 }}>
            Z
          </div>
          zephra<span style={{ color: '#00c4a1', fontSize: 30, marginLeft: 6 }}>AI</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
            The AI marketing platform that drives better marketing ROI.
          </div>
          <div style={{ fontSize: 28, color: '#b5c4ce' }}>Google · Meta · LinkedIn Ads, optimised for leads that convert.</div>
        </div>
        <div style={{ display: 'flex', gap: 40, fontSize: 26, color: '#00c4a1', fontWeight: 700 }}>
          <span>Book a 30-minute demo</span>
          <span style={{ color: '#b5c4ce' }}>zephraai.com</span>
        </div>
      </div>
    ),
    size,
  )
}
