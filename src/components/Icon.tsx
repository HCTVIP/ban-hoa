const paths = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  truck: 'M3 6h11v10H3z M14 10h4l3 3v3h-7 M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  card: 'M4 7h16v12H4z M4 7l8 6 8-6',
  camera: 'M4 8h4l2-3h4l2 3h4v11H4z M12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  leaf: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15z M5 19l8-8',
  wallet: 'M3 7h18v12H3z M16 13h2 M3 7l3-3h12v3',
  gift: 'M4 10h16v10H4z M3 7h18v3H3z M12 7v13 M12 7S10 3 8 4s0 3 4 3c4 0 6-2 4-3s-4 3-4 3',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  bag: 'M5 8h14l-1 13H6z M9 8V6a3 3 0 0 1 6 0v2',
  chat: 'M4 5h16v11H9l-5 4z',
  messenger: 'M12 3a9 9 0 0 0-9 8.8c0 2.5 1.1 4.7 2.9 6.2V21l3-1.6c.9.2 1.9.4 3.1.4a9 9 0 0 0 0-17.8z M7 13.5l4-4.5 2.5 2.5L17 8.5l-4 4.5-2.5-2.5z'
} as const

export type IconName = keyof typeof paths

/** Biểu tượng nét mảnh dùng chung (thay emoji) */
export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={1.6}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      className={className ? `icon ${className}` : 'icon'}
    >
      <path d={paths[name]} />
    </svg>
  )
}
