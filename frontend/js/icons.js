const line = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const icons = {
  arrowUp: line('<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>'),
  arrowRight: line('<path d="M5 12h14M12.5 5.5 19 12l-6.5 6.5"/>'),
  sparkle: line('<path d="M11 3.5c.6 4.4 2.3 6.1 6.7 6.7-4.4.6-6.1 2.300-6.700 6.700-.6-4.400-2.300-6.100-6.700-6.700 4.400-.6 6.100-2.300 6.700-6.700Z"/><path d="M18.5 15.500c.2 1.700.900 2.400 2.500 2.600-1.600.2-2.300.9-2.500 2.600-.2-1.700-.9-2.400-2.500-2.600 1.600-.2 2.300-.9 2.500-2.600Z"/>'),
  chat: line('<path d="M20.5 11.8a8.3 8.3 0 0 1-12.100 7.400L3.500 20.500l1.300-4.700A8.300 8.300 0 1 1 20.500 11.800Z"/>'),
  close: line('<path d="M6 6l12 12M18 6 6 18"/>'),
  copy: line('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.500A2.500 2.500 0 0 1 7.500 4H15"/>'),
  check: line('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),
  plus: line('<path d="M12 5v14M5 12h14"/>'),
  eye: line('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="2.800"/>'),
  // On-page dock (js/dock.js)
  globe: line('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z"/>'),
  gauge: line('<path d="M4.2 16.5a8.5 8.5 0 1 1 15.6 0"/><path d="m12 13 3.6-4.2"/><circle cx="12" cy="13.6" r="1.4"/>'),
  route: line('<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>'),
  quote: line('<path d="M5 18.5V13c0-4 2-6.6 5-7.5M14 18.5V13c0-4 2-6.6 5-7.5"/><path d="M5 13h4.5v5.5H5ZM14 13h4.5v5.5H14Z"/>'),
  contact: line('<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.6"/><path d="M7.6 17c.8-2 2.4-3 4.4-3s3.6 1 4.4 3"/>'),
  note: line('<path d="M6 3.5h8.5L19 8v12.5H6Z"/><path d="M14 3.5V8h5M9 12.5h6.5M9 16h4.5"/>'),
  grid: line('<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>'),
  doc: line('<path d="M7 3.5h10a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>'),
  dot: line('<circle cx="12" cy="12" r="3.2"/>'),
  // Greater Bay Area routes (js/gba.js): ship, lorry, train, plane; harbour for the sidebar.
  gba_sea: line('<path d="M3.5 15.5h17l-2.2 4H5.7Z"/><path d="M6.5 15.5V10h11v5.5M9 10V6.5h6V10"/><path d="M3 20.6c1.5 0 1.5-.9 3-.9s1.5.9 3 .9 1.5-.9 3-.9 1.5.9 3 .9 1.5-.9 3-.9 1.5.9 3 .9"/>'),
  gba_truck: line('<path d="M3.5 6.5h10.5v9.5H3.5Z"/><path d="M14 9.5h3.6l2.9 3.3V16H14"/><circle cx="7" cy="17.6" r="1.7"/><circle cx="17" cy="17.6" r="1.7"/>'),
  gba_rail: line('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 10.5h12M9.5 13.6h.01M14.5 13.6h.01"/><path d="m8.5 16.5-2.5 4M15.5 16.5l2.5 4"/>'),
  gba_air: line('<path d="M10.6 3.8c.8-.8 2-.8 2.8 0 .4.4.6 1 .6 1.5v4.1l6.5 3.8v2l-6.5-1.9v3.9l2 1.6v1.7L12 19.4l-4 1.1v-1.7l2-1.6v-3.9l-6.5 1.9v-2L10 9.4V5.3c0-.5.2-1.1.6-1.5Z"/>'),
  // Page icons
  home: line('<path d="M4 10.4 12 4l8 6.4V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1Z"/>'),
  box: line('<path d="M12 3.6 19.8 7.6v8.8L12 20.4 4.2 16.4V7.6Z"/><path d="M4.4 7.7 12 11.6l7.6-3.9M12 11.6v8.6"/>'),
  flag: line('<path d="M5.5 20.5V4"/><path d="M5.5 4.6h11.2l-2.3 3.9 2.3 3.9H5.5"/>'),
  people: line('<circle cx="9" cy="8.4" r="3.2"/><path d="M3.4 19.2c.6-3.2 2.8-5.1 5.6-5.1s5 1.9 5.6 5.1"/><path d="M15.6 5.4a3.2 3.2 0 0 1 0 6M17.4 14.3c1.8.7 2.9 2.3 3.2 4.9"/>'),
  map: line('<path d="M9 4.6 3.6 6.6v12.8L9 17.4l6 2 5.4-2V4.6L15 6.6Z"/><path d="M9 4.6v12.8M15 6.6v12.8"/>'),
  sidebar: line('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M9.5 4.5v15"/>'),
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7.500" y="7.500" width="9" height="9" rx="2" fill="currentColor"/></svg>',
  sail: '<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M14.400 3c3.900 4.800 6.300 9.900 6.800 15.600h-6.800V3Z" fill="currentColor"/><path d="M12.300 7c-1.200 4.300-3.200 8.200-5.900 11.600h5.900V7Z" fill="currentColor" opacity=".42"/><path d="M4 22.600c2.200 1.500 4.400 1.500 6.600 0 2.200 1.500 4.500 1.500 6.800 0 2.200 1.500 4.400 1.500 6.600 0" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',
};

// Fill every <span data-icon="name"> placeholder in static markup.
export function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icons[el.dataset.icon] || ''; });
}
