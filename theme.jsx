// theme.jsx — Design tokens + global CSS

const THEMES = {
  garden: {
    name: 'Garten',
    primary: 'oklch(0.55 0.13 148)',
    primarySoft: 'oklch(0.94 0.05 148)',
    primaryInk: 'oklch(0.32 0.08 148)',
    accent: 'oklch(0.62 0.17 28)',       // tomato
    accentSoft: 'oklch(0.95 0.04 28)',
    warn: 'oklch(0.72 0.16 65)',          // carrot
    warnSoft: 'oklch(0.95 0.05 70)',
  },
  sunrise: {
    name: 'Sonnenaufgang',
    primary: 'oklch(0.66 0.17 55)',
    primarySoft: 'oklch(0.95 0.05 65)',
    primaryInk: 'oklch(0.4 0.1 55)',
    accent: 'oklch(0.6 0.17 25)',
    accentSoft: 'oklch(0.95 0.04 25)',
    warn: 'oklch(0.6 0.14 145)',
    warnSoft: 'oklch(0.94 0.05 145)',
  },
  berry: {
    name: 'Beere',
    primary: 'oklch(0.5 0.16 340)',
    primarySoft: 'oklch(0.95 0.04 340)',
    primaryInk: 'oklch(0.32 0.09 340)',
    accent: 'oklch(0.65 0.15 50)',
    accentSoft: 'oklch(0.95 0.04 60)',
    warn: 'oklch(0.6 0.14 145)',
    warnSoft: 'oklch(0.94 0.05 145)',
  },
  tomato: {
    name: 'Tomate',
    primary: 'oklch(0.6 0.18 25)',
    primarySoft: 'oklch(0.95 0.04 25)',
    primaryInk: 'oklch(0.38 0.1 25)',
    accent: 'oklch(0.6 0.15 145)',
    accentSoft: 'oklch(0.94 0.05 145)',
    warn: 'oklch(0.7 0.16 65)',
    warnSoft: 'oklch(0.95 0.05 70)',
  },
};

const FONT_PAIRINGS = {
  bricolage: {
    name: 'Bricolage + Jakarta',
    head: '"Bricolage Grotesque", ui-sans-serif, system-ui',
    body: '"Plus Jakarta Sans", ui-sans-serif, system-ui',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
  },
  outfit: {
    name: 'Outfit + DM Sans',
    head: '"Outfit", ui-sans-serif, system-ui',
    body: '"DM Sans", ui-sans-serif, system-ui',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap',
  },
  space: {
    name: 'Space + Manrope',
    head: '"Space Grotesk", ui-sans-serif, system-ui',
    body: '"Manrope", ui-sans-serif, system-ui',
    googleUrl: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap',
  },
};

const DENSITIES = {
  cosy: { pad: 16, gap: 14, cardPad: 18, cardRadius: 22, listGap: 10 },
  compact: { pad: 12, gap: 8, cardPad: 12, cardRadius: 16, listGap: 6 },
};

function buildCss(theme, font, density) {
  return `
:root {
  --bg: oklch(0.985 0.008 95);
  --bg-tint: oklch(0.97 0.012 100);
  --surface: #ffffff;
  --line: oklch(0.92 0.01 110);
  --line-soft: oklch(0.95 0.01 110);
  --ink: oklch(0.22 0.02 145);
  --ink-soft: oklch(0.5 0.015 140);
  --ink-faint: oklch(0.65 0.012 140);
  --primary: ${theme.primary};
  --primary-soft: ${theme.primarySoft};
  --primary-ink: ${theme.primaryInk};
  --accent: ${theme.accent};
  --accent-soft: ${theme.accentSoft};
  --warn: ${theme.warn};
  --warn-soft: ${theme.warnSoft};
  --head: ${font.head};
  --body: ${font.body};
  --pad: ${density.pad}px;
  --gap: ${density.gap}px;
  --cardPad: ${density.cardPad}px;
  --cardRadius: ${density.cardRadius}px;
  --listGap: ${density.listGap}px;
}
* { box-sizing: border-box; }
body, html { margin: 0; padding: 0; }
body {
  background: oklch(0.95 0.01 100);
  font-family: var(--body);
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.app-root {
  font-family: var(--body);
  color: var(--ink);
  background: var(--bg);
  height: 100%;
  display: flex;
  flex-direction: column;
}
h1, h2, h3, h4, .head { font-family: var(--head); font-weight: 600; margin: 0; letter-spacing: -0.01em; }
button { font-family: inherit; }

.scroll-area {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  min-height: 0;
}
.scroll-area::-webkit-scrollbar { display: none; }
.scroll-area > * { flex-shrink: 0; min-height: auto; }

/* card */
.card {
  background: var(--surface);
  border-radius: var(--cardRadius);
  padding: var(--cardPad);
  border: 1px solid var(--line-soft);
}
.card-flat {
  background: var(--bg-tint);
  border-radius: var(--cardRadius);
  padding: var(--cardPad);
}

/* chip */
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  background: var(--bg-tint);
  color: var(--ink-soft);
  border: 1px solid var(--line);
  white-space: nowrap;
}
.chip.solid { background: var(--ink); color: white; border-color: transparent; }
.chip.primary { background: var(--primary-soft); color: var(--primary-ink); border-color: transparent; }
.chip.accent { background: var(--accent-soft); color: var(--accent); border-color: transparent; }
.chip.warn { background: var(--warn-soft); color: oklch(0.4 0.1 65); border-color: transparent; }

/* btn */
.btn {
  appearance: none;
  border: 0;
  background: var(--primary);
  color: white;
  font-weight: 600;
  font-family: var(--body);
  border-radius: 999px;
  padding: 14px 20px;
  font-size: 15px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform .12s ease, box-shadow .12s ease;
}
.btn:active { transform: translateY(1px); }
.btn.ghost { background: var(--bg-tint); color: var(--ink); }
.btn.outline { background: transparent; color: var(--ink); border: 1px solid var(--line); }
.btn.sm { padding: 8px 14px; font-size: 13px; }

/* avatar */
.avatar {
  width: 28px; height: 28px; border-radius: 999px;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: white;
  font-family: var(--head); letter-spacing: 0;
  flex-shrink: 0;
  border: 2px solid var(--surface);
}
.avatar.lg { width: 44px; height: 44px; font-size: 16px; }
.avatar.md { width: 36px; height: 36px; font-size: 14px; }
.avatar-stack { display: inline-flex; }
.avatar-stack .avatar + .avatar { margin-left: -10px; }

/* divider */
.divider { height: 1px; background: var(--line-soft); margin: 8px 0; }

/* progress */
.progress {
  height: 6px; background: var(--bg-tint); border-radius: 999px; overflow: hidden;
}
.progress > i { display: block; height: 100%; background: var(--primary); border-radius: 999px; }

/* section header */
.section-h {
  display: flex; align-items: baseline; justify-content: space-between;
  padding: 4px 2px; margin-bottom: 8px;
}
.section-h h3 { font-size: 13px; font-weight: 600; color: var(--ink-soft); letter-spacing: 0.04em; text-transform: uppercase; }
.section-h .link { font-size: 13px; color: var(--primary-ink); font-weight: 600; }

/* placeholder image */
.ph {
  background:
    repeating-linear-gradient(135deg, oklch(0.94 0.02 110) 0 8px, oklch(0.97 0.015 100) 8px 16px);
  border-radius: 16px;
  display: flex; align-items: center; justify-content: center;
  color: var(--ink-faint); font-family: ui-monospace, monospace; font-size: 11px;
}

/* fridge metaphor */
.fridge {
  background: linear-gradient(180deg, var(--bg) 0%, var(--bg-tint) 100%);
  border-radius: 28px;
  border: 1px solid var(--line);
  overflow: hidden;
  position: relative;
}
.fridge-shelf {
  border-top: 1px solid var(--line);
  padding: 14px 14px 14px;
}
.fridge-shelf:first-child { border-top: 0; }
.fridge-shelf-label {
  font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--ink-faint); margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
}
.fridge-items {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.fridge-item {
  aspect-ratio: 1 / 1.15;
  background: var(--surface);
  border-radius: 12px;
  border: 1px solid var(--line-soft);
  padding: 6px;
  display: flex; flex-direction: column; justify-content: space-between;
  position: relative;
  overflow: hidden;
}
.fridge-item .emoji-spot { font-size: 24px; line-height: 1; }
.fridge-item .item-name { font-size: 10px; font-weight: 600; line-height: 1.15; }
.fridge-item .item-qty { font-size: 9px; color: var(--ink-faint); }
.fridge-item.warn { background: var(--warn-soft); }
.fridge-item.danger { background: var(--accent-soft); }
.fridge-item .expire-dot {
  position: absolute; top: 6px; right: 6px;
  width: 6px; height: 6px; border-radius: 999px;
}

/* keyframes */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.pulse { animation: pulse 2s ease-in-out infinite; }
.slide-up { animation: slideUp 0.3s ease-out; }
`;
}

Object.assign(window, { THEMES, FONT_PAIRINGS, DENSITIES, buildCss });
