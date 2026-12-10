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
      <path d="M7.75 9h16.5a1.75 1.75 0 0 1 0 3.5H7.75a1.75 1.75 0 0 1 0-3.5Zm0 10.5h16.5a1.75 1.75 0 0 1 0 3.5H7.75a1.75 1.75 0 0 1 0-3.5ZM21.25 6A1.75 1.75 0 0 1 23 7.75v16.5a1.75 1.75 0 0 1-3.5 0V7.75A1.75 1.75 0 0 1 21.25 6Z" fill="#FFFFFF" />
      <path d="M10.75 6a1.75 1.75 0 0 1 1.75 1.75v16.5a1.75 1.75 0 0 1-3.5 0V7.75A1.75 1.75 0 0 1 10.75 6Z" fill="#FFD54A" />
      <rect x="19.5" y="19.5" width="3.5" height="3.5" rx="0.75" fill="#43D69C" />
    </svg>
  )
}
