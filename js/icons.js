const paths = {
  home: 'M3 10l9-7 9 7v10H3z M9 20v-6h6v6',
  kana: 'M3 7h10 M8 3c-2 4-3 11-1 15 3 3 8-2 7-5-1-3-7-2-9 1-2 3 1 6 4 4 M15 19l3.5-8 3.5 8 M16.5 16h4',
  cards: 'M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h8 M8 12h5 M2 8v8 M22 8v8',
  grammar: 'M6 4h14v16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M4 17a2 2 0 0 1 2-2h14 M8 8h8 M8 11h6',
  headphones: 'M3 14v-2a9 9 0 0 1 18 0v2 M3 14a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M16 14a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2z',
  mic: 'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 10v2a7 7 0 0 0 14 0v-2 M12 19v3 M9 22h6',
  book: 'M12 7v14 M2.5 4.5c4.2-1 7.1.1 9.5 2.5 2.4-2.4 5.3-3.5 9.5-2.5V18c-4.2-1-7.1 0-9.5 2.5C9.6 18 6.7 17 2.5 18z',
  pen: 'M15 5l4 4 M5 15 16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-5 2z M13 21h8',
  audio: 'M11 5 6 9H3v6h3l5 4z M15 9a4 4 0 0 1 0 6 M18 6a8 8 0 0 1 0 12',
  chevron: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.5 1.5 M17.5 17.5 19 19 M5 19l1.5-1.5 M17.5 6.5 19 5',
  spark: 'M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1z M19 16v6 M16 19h6',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  x: 'm6 6 12 12 M18 6 6 18',
  play: 'm7 4 13 8-13 8z',
  stop: 'M5 5h14v14H5z',
  search: 'M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M16 16l4 4',
  bookmark: 'M6 4h12v17l-6-4-6 4z',
  check: 'm5 12 4 4L19 6',
  chart: 'M4 19h16 M7 15V9 M12 15V5 M17 15v-3',
  chat: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H9l-5 3v-6.4a7.5 7.5 0 1 1 16-4.1z M7 11h1 M11.5 11h1 M16 11h1',
  user: 'M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2',
  rotate: 'M3 11a9 9 0 1 1 3 7 M3 5v6h6',
  eraser: 'M5 12l8-8a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-8 8H9l-4-4a2 2 0 0 1 0-3z M9 8l7 7 M12 19h9',
  eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  list: 'M8 6h12 M8 12h12 M8 18h12 M4 6h.1 M4 12h.1 M4 18h.1',
  light: 'M9 18h6 M10 21h4 M9 15c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7z',
};

export function icon(name) {
  return `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] ?? paths.book}"/></svg>`;
}
