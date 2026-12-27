// One engraved mark for every place. The HUD, both maps, the journal and the
// panels share them, so a place is recognised by shape before its name is read.
// Each mark sits on a 24 unit plate. Lines are cut, solid parts are inlaid.
const marks = {
  // The dispatch desk, with the star key on its face.
  main: ['M3 19.5 5.6 9h12.8L21 19.5ZM8 5.5h8', 'M12 10.6l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1Z'],
  // Two slots weighed against each other.
  gate: ['M4.5 5h5v14h-5ZM14.5 5h5v14h-5ZM9.5 12h5', 'M6 13.2h2V17H6ZM16 7h2v3.8h-2Z'],
  // An open ledger with one window on each page.
  archive: ['M12 6.6C9.6 4.9 6.4 4.6 3 5v13.4c3.4-.4 6.6-.1 9 1.6 2.4-1.7 5.6-2 9-1.6V5c-3.4-.4-6.6-.1-9 1.6ZM12 6.6V20', 'M5.4 8.6h4v3.4h-4ZM14.6 8.6h4v3.4h-4Z'],
  // The great window, the limb of the Earth and the hand rail.
  rail: ['M3.5 17V10C3.5 5.6 7.2 3.5 12 3.5S20.5 5.6 20.5 10v7M2 17h20M5 17v3.5M19 17v3.5M5.6 13.6c3.9-2.7 8.9-2.7 12.8 0', 'M8.6 7.4 9.2 9l1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6L8 9Z'],
  // Two reels and the wire between them.
  recorder: ['M7.5 5.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 1 0 0-8.6ZM16.5 5.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 1 0 0-8.6ZM5 18.6h14M7.5 13.8 9 18.6M16.5 13.8 15 18.6', 'M7.5 8.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8ZM16.5 8.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8Z'],
  // A sun, one tilted orbit and the world on it.
  orrery: ['M4.2 16.6C2 13.6 4.6 9 9.8 6.4s9.8-2.2 10.6.8-2.4 7.2-7.4 9.8-7.6 1.8-8.8-.4ZM12 17.6V21M8.6 21h6.8', 'M12 9.4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5ZM18.8 5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 1 0 0-3.4Z'],
  // One drop held in the pump's collar.
  fuel: ['M5 20.5V8.2L7.4 5h6.2L16 8.2v12.3M3.5 20.5h14M16 11h2.2c1 0 1.6.6 1.6 1.6v4c0 1.7 2.2 1.7 2.2 0V9.4L19.6 7', 'M10.5 9.2c1.9 2.5 2.8 4 2.8 5.3a2.8 2.8 0 0 1-5.6 0c0-1.3.9-2.8 2.8-5.3Z'],
  // The courier aircraft from above, nose to the window.
  plane: ['M12 2.6c1.2 1.4 1.7 3.2 1.7 5.6l7.8 5.4v2.2l-7.8-2.2-.5 4.6 2.6 1.9v1.5L12 20.7l-3.8.9v-1.5l2.6-1.9-.5-4.6-7.8 2.2v-2.2l7.8-5.4c0-2.4.5-4.2 1.7-5.6Z', 'M12 5.6l.8 2.6L12 11l-.8-2.8Z'],
  // The service rover on its three wheels.
  rover: ['M3 13.6 5.2 8h9.2l2.2 3.4H21v3.4H3ZM8 8V4.6M6 4.6h4', 'M6.4 14.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 1 0 0-4.8ZM12 14.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 1 0 0-4.8ZM17.6 14.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 1 0 0-4.8Z'],
  // Lunar base: the relay mast, the witness key and the battery core.
  relay: ['M12 10.5V21M8 21h8M7.6 13.6a6.2 6.2 0 0 1 0-8.8M16.4 13.6a6.2 6.2 0 0 0 0-8.8M4.8 16.2a10 10 0 0 1 0-14M19.2 16.2a10 10 0 0 0 0-14', 'M12 7.1a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 1 0 0-4.2Z'],
  witness: ['M8.2 4.2a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 1 0 0-9.2ZM11.6 12l7.9 7.9M16.4 16.8l2.4-2.4M19.5 19.9l1.6-1.6', 'M8.2 7.2a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 1 0 0-3.2Z'],
  core: ['M6 5.4h12v15H6ZM9.4 5.4V3h5.2v2.4M6 16.2h12', 'M12.8 7.4 9 12.4h2.6l-.6 3 3.9-5h-2.6Z'],
};

export const places = Object.freeze(Object.keys(marks));

// Built with node calls, so no game text can ever reach a markup parser.
export function glyph(place, doc = document) {
  if (!Object.hasOwn(marks, place)) return null;
  const space = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(space, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'glyph');
  svg.setAttribute('aria-hidden', 'true');
  for (const [i, d] of marks[place].entries()) {
    const path = doc.createElementNS(space, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', i ? 'inlay' : 'cut');
    svg.append(path);
  }
  return svg;
}
