const paths: Record<string, string> = {
  mask: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="1.75" d="M12 30 25 25l4-13q7-5 16 0l4 15 11 5q-17 5-43-1zM24 33l-4 9-14 8q12 1 27-9l5 8 10-11-3-6M29 49l8 9 14-7-8-8"/><path d="m27 23 19 2m-31 6 16-2 23 3M7 49l16-5 5-5m6 11 5 5 8-5M31 14l-2 7m4-8-1 6m14 16-5 6"/><ellipse cx="32" cy="36" rx="4.3" ry="3.1" transform="rotate(-12 32 36)"/><path stroke-width=".7" d="m36 13 1 7m3-6 2 7M22 40l3-4m-1 5 3-4m8 6 2-3m0 5 3-5m1 3 2-4"/></g>',
  play: '<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  back: '<path d="m14 5-7 7 7 7"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  book: '<path d="M3 4q6-2 9 2 4-4 9-2v15q-5-2-9 1-4-3-9-1zM12 6v14"/>',
  saves: '<path d="M5 5h14v16l-7-4-7 4zM8 2h13v15"/>',
  gear: '<path d="m10 3 .6-1h2.8l.6 2 2 .8 1.8-.9 1.9 1.9-.9 1.9.9 2 2 .6v2.8l-2 .6-.9 2 .9 1.8-1.9 1.9-1.8-.9-2 .9-.6 2h-2.8l-.6-2-2-.9-1.9.9-1.9-1.9.9-1.8-.8-2-2-.6v-2.8l2-.6.8-2-.9-1.9 1.9-1.9 1.9.9 2-.8z"/><circle cx="12" cy="12" r="3"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  sound: '<path d="M3 10h4l5-5v14l-5-5H3zM15 8q4 4 0 8m3-11q6 7 0 14"/>',
  mute: '<path d="M3 10h4l5-5v14l-5-5H3zM16 9l5 6m0-6-5 6"/>',
  pin: '<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 0 1 14 0z"/><circle cx="12" cy="9" r="2"/>',
  access:
    '<circle cx="12" cy="4" r="2"/><path d="m4 8 8 2 8-2m-8 2v5m0-2-5 8m5-8 5 8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  map: '<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  feather: '<path d="M3 21 16 8m-8 9-1-6Q12 2 21 3q0 8-8 14z"/>',
  leaf: '<path d="M4 19q-4-15 16-16 0 17-16 16zm-2 3L16 8"/>',
  hand: '<path d="m6 13-2-4q0-2 2-1l3 4-2-8q0-2 2-1l3 8-1-9q1-2 2 0l2 9 1-8q1-2 2 0l-1 10 2-4q2-2 3 0-3 14-10 13-4 0-6-9z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  restore: '<path d="M4 10a8 8 0 1 1 1 8m-1-8V4m0 6h6"/>',
  moon: '<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12z"/>',
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><path d="m12 8 3 4-3 4-3-4z"/>',
  rain: '<path d="M6 15a4 4 0 0 1 0-8 6 6 0 0 1 11-1 5 5 0 0 1 1 10H6zm1 3-1 3m6-3-1 3m6-3-1 3"/>',
  compass:
    '<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2.2 5.2-5.2 2.2 2.2-5.2z"/>',
  eye: '<path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3"/>',
  talk: '<path d="M3 4h18v13H9l-6 4z"/>',
};
export const icon = (id: string) =>
  '<svg aria-hidden="true" viewBox="0 0 ' +
  (id === "mask" ? "64 64" : "24 24") +
  '" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">' +
  (paths[id] || paths.feather) +
  "</svg>";
