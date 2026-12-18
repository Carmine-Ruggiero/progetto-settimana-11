const base = { width: 20, height: 20, viewBox: '0 0 24 24', 'aria-hidden': true }

export const HomeIcon = () => (
  <svg {...base} fill="currentColor"><path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3L12 3z" /></svg>
)
export const HeartIcon = ({ filled = false, size = 20 }) => (
  <svg {...base} width={size} height={size} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 4.2 2.4h2.6C14 6.1 15.500 5 17.500 5 21 5 22.800 8.600 21.500 11.800 19.500 16.400 12 21 12 21z" />
  </svg>
)
export const SunIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" fill="currentColor" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
  </svg>
)
export const MoonIcon = () => (
  <svg {...base} fill="currentColor"><path d="M21 14.500A9 9 0 0 1 9.500 3a9 9 0 1 0 11.500 11.500z" /></svg>
)
export const PlayIcon = ({ size = 20 }) => (
  <svg {...base} width={size} height={size} fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
)
export const PauseIcon = ({ size = 20 }) => (
  <svg {...base} width={size} height={size} fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
)
export const NextIcon = () => (
  <svg {...base} width={16} height={16} fill="currentColor"><path d="M6 5v14l10-7zM17 5h2v14h-2z" /></svg>
)
export const PrevIcon = () => (
  <svg {...base} width={16} height={16} fill="currentColor"><path d="M18 5v14L8 12zM5 5h2v14H5z" /></svg>
)
export const ShuffleIcon = () => (
  <svg {...base} width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
  </svg>
)
export const RepeatIcon = () => (
  <svg {...base} width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />
  </svg>
)
export const SpotifyLogo = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#fff" />
    <g fill="none" stroke="#000" strokeLinecap="round">
      <path d="M5.500 9.200c4.300-1.200 9-.9 13 1.200" strokeWidth="2" />
      <path d="M6.200 12.700c3.600-1 7.500-.7 10.800 1" strokeWidth="1.700" />
      <path d="M7 15.900c3-.8 6-.5 8.600.8" strokeWidth="1.400" />
    </g>
  </svg>
)
