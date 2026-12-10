import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0A7A55',
          borderRadius: '36px',
        }}
      >
        <svg width="128" height="128" viewBox="0 0 32 32" fill="none">
          <rect x="6" y="9" width="20" height="3.5" rx="1.75" fill="#FFFFFF" />
          <rect x="6" y="19.5" width="20" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.88" />
          <rect x="9" y="6" width="3.5" height="20" rx="1.75" fill="#FFD54A" />
          <rect x="19.5" y="6" width="3.5" height="20" rx="1.75" fill="#FFFFFF" opacity="0.92" />
        </svg>
      </div>
    ),
    { ...size }
  )
}
