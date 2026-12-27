const paths = {
  download: ['M12 3v12m-5-5 5 5 5-5', 'M4 16v5h16v-5'],
  document: ['M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8M8 16h6'],
  'arrow-down': ['M12 4v16m-6-6 6 6 6-6'],
  'arrow-up': ['M12 20V4m-6 6 6-6 6 6'],
  'arrow-right': ['M4 12h16m-6-6 6 6-6 6'],
  external: ['M14 3h7v7m0-7L10 14', 'M10 3H3v18h18v-7'],
  mail: ['M3 5h18v14H3V5Zm0 1 9 7 9-7'],
  phone: [
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z',
  ],
  location: [
    'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z',
    'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  ],
  school: ['M2 9 12 4l10 5-10 5L2 9Zm4 3v6c4 3 8 3 12 0v-6m4-3v8'],
  check: ['m5 12 4 4L19 6'],
  chevron: ['m9 5 7 7-7 7'],
  menu: ['M4 6h16M4 12h16M4 18h16'],
  close: ['m5 5 14 14M5 19 19 5'],
  corporate: ['M3 21h18M5 21V3h10v18m0-12h5v12M8 7h4M8 11h4M8 15h4'],
  store: ['M3 10h18l-2-6H5l-2 6Zm1 0v11h16V10M8 21v-7h8v7'],
  shield: ['M12 3 3 7v6c0 5 9 9 9 9s9-4 9-9V7l-9-4Z', 'm8 12 3 3 5-6'],
  users: [
    'M16 21v-3c0-3-3-4-6-4s-6 1-6 4v3m16 0v-3c0-2-1-3-3-4',
    'M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-3a4 4 0 0 1 0 7',
  ],
  article: ['M4 3h16v18H4V3Zm4 5h8M8 12h8M8 16h5'],
  globe: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z'],
  code: ['m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18'],
  server: ['M3 3h18v7H3V3Zm0 11h18v7H3v-7ZM7 6h1m-1 11h1'],
  database: ['M21 5c0 5-18 5-18 0s18-5 18 0Zm0 0v14c0 5-18 5-18 0V5m0 7c0 5 18 5 18 0'],
  api: ['M8 8 4 12l4 4m8-8 4 4-4 4M14 4l-4 16'],
  layers: ['m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5'],
  cloud: ['M7 19a5 5 0 1 1 0-10 6 6 0 0 1 12-1 5.5 5.5 0 0 1 0 11H7Z'],
  rocket: ['m14 4 7-1-1 7-9 9-6-6 9-9ZM5 13l-3 3 5 1m4 2-1 4 5-5', 'M17 7h.01M4 20l-2 2'],
  search: ['M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6'],
  plan: ['M4 21V3h16v18H4Zm4-14h8M8 11h8M8 15h4'],
  design: ['m3 17 14-14 4 4L7 21H3v-4Zm11-11 4 4'],
  test: ['M8 3H4v18h16V3h-4M8 2h8v5H8V2Zm0 12 3 3 5-6'],
};

export default function Icon({ name, className = '' }) {
  if (name === 'linkedin') {
    return (
      <svg
        className={`icon ${className}`}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        fill="currentColor"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {(paths[name] || paths.code).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
