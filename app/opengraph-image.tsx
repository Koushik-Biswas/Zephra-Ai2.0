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
          background: '#f6f5f1',
          color: '#151513',
          borderTop: '12px solid #0b7d66',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: '#0b7d66', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontSize: 34 }}>
            Z
          </div>
          zephra<span style={{ color: '#8a877e', fontSize: 30, marginLeft: 6 }}>AI</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 600, lineHeight: 1.06, letterSpacing: -2.5, maxWidth: 980 }}>
            The AI marketing platform that drives better marketing ROI.
          </div>
          <div style={{ fontSize: 28, color: '#6f6c64' }}>For Google, Meta & LinkedIn Ads. Optimised for leads that convert.</div>
        </div>
        <div style={{ display: 'flex', gap: 40, fontSize: 26, color: '#151513', fontWeight: 700 }}>
          <span>Book a 30-minute demo</span>
          <span style={{ color: '#6f6c64' }}>zephraai.com</span>
        </div>
      </div>
    ),
    size,
  )
}
