import type { SVGProps } from "react"

/**
 * Minimal line-art interpretation of a lynx, used as a very subtle
 * recurring visual signature (inspired by Kosovo's Balkan lynx) rather
 * than a literal illustration or mascot. Single continuous-feeling
 * outline, no fill, no facial detail — reads as an abstract mark at
 * low opacity, not a cartoon animal.
 */
export function LynxMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 260"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* ear tufts */}
      <path d="M96 58 L84 14 L118 44" />
      <path d="M232 44 L266 14 L254 58" />
      {/* head */}
      <path d="M84 58 C70 90 74 128 108 148 C118 154 132 158 150 159" />
      <path d="M254 58 C268 90 264 128 230 148 C220 154 206 158 188 159" />
      <path d="M108 148 C126 168 212 168 230 148" />
      {/* muzzle / jaw detail */}
      <path d="M150 159 C156 170 182 170 188 159" />
      {/* body, arched back to haunch */}
      <path d="M112 150 C90 176 78 214 92 246" />
      <path d="M226 150 C260 168 300 172 330 158" />
      <path d="M330 158 C352 148 366 130 372 108" />
      {/* front leg */}
      <path d="M118 152 C110 180 104 210 98 244" />
      {/* tail, short and bobbed */}
      <path d="M330 158 C338 172 336 186 322 194" />
      {/* whisker marks, spare */}
      <path d="M148 122 L128 118" />
      <path d="M148 130 L126 132" />
      <path d="M190 122 L210 118" />
      <path d="M190 130 L212 132" />
    </svg>
  )
}
