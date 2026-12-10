export default function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="32" height="32" rx="8" fill="#04724D" />
      <rect x="6" y="9" width="20" height="3.5" rx="1.75" fill="#FFFFFF" />
      <rect x="6" y="19.5" width="20" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.88" />
      <rect x="9" y="6" width="3.5" height="20" rx="1.75" fill="#FFD54A" />
      <rect x="19.5" y="6" width="3.5" height="20" rx="1.75" fill="#FFFFFF" opacity="0.92" />
      <rect x="9" y="9" width="3.5" height="3.5" rx="0.75" fill="#FFD54A" />
      <rect x="19.5" y="19.5" width="3.5" height="3.5" rx="0.75" fill="#43D69C" />
    </svg>
  )
}
