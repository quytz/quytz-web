/**
 * Quýtz Web - SF Symbols Vector Icon Library
 * Provides crisp, authentic Apple SF Symbols as inline SVG markup.
 */

const SF_ICONS = {
  // Navigation & Actions
  "gearshape": `<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/>`,
  "folder": `<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>`,
  "book.closed": `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/>`,
  "character.book.closed": `<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M9 13.5 12 7l3 6.5"/><path d="M9.8 11.5h4.4"/>`,
  "graduationcap": `<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>`,
  "plus": `<path d="M12 5v14M5 12h14"/>`,
  "plus.circle": `<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>`,
  "square.and.pencil": `<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>`,
  "ellipsis": `<circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/>`,
  "arrow.counterclockwise": `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>`,
  "checkmark": `<path d="M20 6 9 17l-5-5"/>`,
  "checkmark.circle": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
  "checkmark.seal": `<path d="M12 2l2.4 2.9 3.7-.4 1.2 3.5 3.4 1.6-1.1 3.6 1.8 3.3-3.1 2.1-.2 3.7-3.7.8-2.4 2.9-2.4-2.9-3.7-.8-.2-3.7-3.1-2.1 1.8-3.3-1.1-3.6 3.4-1.6 1.2-3.5 3.7.4L12 2z"/><path d="m9 12 2 2 4-4"/>`,
  "xmark": `<path d="M18 6 6 18M6 6l12 12"/>`,
  "xmark.circle": `<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>`,
  "line.3.horizontal": `<path d="M4 6h16M4 12h16M4 18h16"/>`,
  "arrow.triangle.2.circlepath": `<path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>`,
  "shuffle": `<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>`,
  "square.stack": `<path d="M4 7V4a2 2 0 0 1 2-2h8.5L20 7.5V17a2 2 0 0 1-2 2h-3"/><rect width="14" height="14" x="2" y="7" rx="2"/>`,
  "checklist": `<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/><path d="M7 8h2M7 12h2M7 16h2"/>`,
  "cpu": `<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>`,
  "wand.and.rays": `<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>`,
  "wand.and.rays": `<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>`,
  "arrow.left": `<path d="M19 12H5M12 19l-7-7 7-7"/>`,
  "arrow.right": `<path d="M5 12h14M12 5l7 7-7 7"/>`,
  "trophy": `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16M12 15a6 6 0 0 0 6-6V3H6v6a6 6 0 0 0 6 6z"/><path d="M12 15v7"/>`,
  "lightbulb": `<path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .5 2.34 1.5 3.5.76.76 1.23 1.52 1.41 2.5h6.18z"/>`,
  "trash": `<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>`,
  "doc.text": `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>`,
  "clock": `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  "info.circle": `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>`,
  "tray.and.arrow.down": `<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 14.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5"/><path d="M20 15h-4l-2 3h-4l-2-3H4"/>`,
  "tray.and.arrow.up": `<path d="M12 15V3m0 0 4 4m-4-4-4 4"/><path d="M4 14.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4.5"/><path d="M20 15h-4l-2 3h-4l-2-3H4"/>`,
  "doc.on.doc": `<path d="M20 9v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/><path d="M4 15V4a2 2 0 0 1 2-2h10"/>`,
  "play.circle": `<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"/>`,
  "list.bullet": `<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>`,
  "target": `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
  "arrow.right.arrow.left": `<path d="m17 7 4 4-4 4M21 11H3M7 17l-4-4 4-4M3 13h18"/>`,
  "bubble.left.and.bubble.right": `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
  "paperplane": `<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>`,
  "envelope": `<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,
  "exclamationmark.bubble": `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`,
  "ladybug": `<path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6 13H2"/><path d="M3 21l3.5-3.5"/><path d="M22 13h-4"/><path d="M21 21l-3.5-3.5"/>`
};

/**
 * Render an SF Symbol as SVG markup.
 * @param {string} name - The SF symbol key.
 * @param {object} [options] - Options: size (px or em), color, extraClass, style, strokeWidth.
 * @returns {string} SVG markup string.
 */
export function renderSF(name, options = {}) {
  const innerPaths = SF_ICONS[name] || SF_ICONS["info.circle"];
  const size = options.size || "1.1em";
  const extraClass = options.extraClass ? ` ${options.extraClass}` : "";
  const strokeWidth = options.strokeWidth || 2;
  const style = options.style ? ` style="${options.style}"` : "";

  return `<svg class="sf-icon${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"${style} aria-hidden="true">${innerPaths}</svg>`;
}
