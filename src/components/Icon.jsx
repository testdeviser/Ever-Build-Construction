const paths = {
  building: 'M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6',
  kitchen: 'M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM7 12V6a2.5 2.5 0 0 1 5 0M3 12h18M8 20l-1 2M16 20l1 2',
  roof: 'M2 13 12 5l10 8M6 10v9h12v-9M9.5 19v-5h5v5M17 9V5h2v5.500',
  garden: 'M12 21v-9M12 14c-5 0-7-3-7-7 5 0 7 3 7 7ZM12 12c0-4 2-7 7-8 0 5-2 8-7 8ZM5 21h14',
  windows: 'M5 3h14v18H5zM12 3v18M5 12h14M3 21h18',
  repairs: 'M14.500 6.500a4.500 4.500 0 0 1 6-1.500l-3 3 1.500 1.500 3-3a4.500 4.500 0 0 1-6 5.500L8 20a2.100 2.100 0 0 1-3-3l8-8a4.500 4.500 0 0 1 1.500-2.500Z',
  arrow: 'M7 17 17 7M8 7h9v9',
  tick: 'm5 12.500 4.500 4.500L19 7.500',
  facebook: 'M14 21v-7.500h3l.5-3.500H14V8c0-1.200.5-2 2-2h1.700V3.200C17.200 3.100 16.300 3 15.300 3 12.400 3 10.500 4.800 10.500 7.700V10H7.500v3.500h3V21',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17 7h.01',
  linkedin: 'M5 10v10M5 5h.01M10 20V10M10 14.500a4.500 4.500 0 0 1 9 0V20',
  youtube: 'M6.500 5h11A4.500 4.500 0 0 1 22 9.500v5a4.500 4.500 0 0 1-4.500 4.500h-11A4.500 4.500 0 0 1 2 14.500v-5A4.500 4.500 0 0 1 6.500 5ZM10 9l5 3-5 3Z',
  mail: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3.500 7.500 12 13l8.500-5.500',
  phone: 'M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
}

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
