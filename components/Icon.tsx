import type { IconName } from '@/lib/content'

const paths: Record<IconName | 'check' | 'arrow' | 'play' | 'sun' | 'moon' | 'x', string> = {
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  channels: 'M4 6h6v5H4zM14 6h6v5h-6zM9 15h6v5H9zM7 11v2h10v-2M12 13v2',
  flow: 'M4 7h4l2 3h4l2-3h4M4 17h4l2-3h4l2 3h4M3 7h.01M3 17h.01',
  decide: 'M12 3v6M12 9l-6 6M12 9l6 6M12 9v6M6 15v5M18 15v5M12 15v5',
  shield: 'M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Zm-3.5 9 2.5 2.5 4.5-5',
  context: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6M4 20h16',
  team: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 0a2.5 2.5 0 1 0 0-5M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 14c2.4.3 4 2.6 4 6',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 3-4-4M8 11h6',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  arrow: 'M5 12h14m-5-5 5 5-5 5',
  play: 'M8 5.5v13l10-6.5-10-6.5Z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-14v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z',
  x: 'm6 6 12 12M18 6 6 18',
}

export type AnyIcon = keyof typeof paths

export function Icon({ name, size = 20, className }: { name: AnyIcon; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}
