// icons.jsx — Custom SVG icons (line, 24x24)
const Icon = ({ name, size = 22, color = 'currentColor', stroke = 1.7 }) => {
  const p = { fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home: <><path {...p} d="M3 11 12 4l9 7"/><path {...p} d="M5 10v9h14v-9"/><path {...p} d="M10 19v-5h4v5"/></>,
    fridge: <><rect {...p} x="6" y="3" width="12" height="18" rx="2"/><path {...p} d="M6 10h12"/><path {...p} d="M9 6.5v1.5"/><path {...p} d="M9 13v2"/></>,
    list: <><path {...p} d="M8 6h12"/><path {...p} d="M8 12h12"/><path {...p} d="M8 18h12"/><circle {...p} cx="4" cy="6" r="1.2"/><circle {...p} cx="4" cy="12" r="1.2"/><circle {...p} cx="4" cy="18" r="1.2"/></>,
    chef: <><path {...p} d="M7 14a4 4 0 1 1 2-7.4 4 4 0 0 1 6 0A4 4 0 1 1 17 14v3H7v-3z"/><path {...p} d="M7 17v2a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2"/></>,
    chart: <><path {...p} d="M4 20V8"/><path {...p} d="M10 20V4"/><path {...p} d="M16 20v-8"/><path {...p} d="M22 20H2"/></>,
    bell: <><path {...p} d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16z"/><path {...p} d="M10 20a2 2 0 0 0 4 0"/></>,
    user: <><circle {...p} cx="12" cy="8" r="4"/><path {...p} d="M4 21a8 8 0 0 1 16 0"/></>,
    plus: <><path {...p} d="M12 5v14M5 12h14"/></>,
    check: <><path {...p} d="M5 12.5 10 17 19 7"/></>,
    chevR: <><path {...p} d="m9 6 6 6-6 6"/></>,
    chevL: <><path {...p} d="m15 6-6 6 6 6"/></>,
    chevD: <><path {...p} d="m6 9 6 6 6-6"/></>,
    close: <><path {...p} d="M6 6l12 12M18 6 6 18"/></>,
    search: <><circle {...p} cx="11" cy="11" r="7"/><path {...p} d="m20 20-3-3"/></>,
    cart: <><path {...p} d="M3 4h2l2.5 11h11L21 7H6"/><circle {...p} cx="9" cy="20" r="1.4"/><circle {...p} cx="17" cy="20" r="1.4"/></>,
    sparkle: <><path {...p} d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2"/></>,
    clock: <><circle {...p} cx="12" cy="12" r="8"/><path {...p} d="M12 8v4l3 2"/></>,
    flame: <><path {...p} d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7-1-1-2-3-1-5-3 1-7 5-7 10 0 3 1 5 5 9z"/><path {...p} d="M11 18a3 3 0 0 0 3-3"/></>,
    leaf: <><path {...p} d="M5 21c0-8 5-13 14-13-1 9-6 14-14 13z"/><path {...p} d="M5 21 14 12"/></>,
    money: <><circle {...p} cx="12" cy="12" r="9"/><path {...p} d="M9 14c0 1.5 1.5 2 3 2s3-.5 3-2-1.5-2-3-2-3-.5-3-2 1.5-2 3-2 3 .5 3 2"/><path {...p} d="M12 7v10"/></>,
    settings: <><circle {...p} cx="12" cy="12" r="3"/><path {...p} d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></>,
    swap: <><path {...p} d="M7 7h13M16 3l4 4-4 4"/><path {...p} d="M17 17H4M8 13l-4 4 4 4"/></>,
    snow: <><path {...p} d="M12 3v18M5.2 7l13.6 10M5.2 17l13.6-10"/><path {...p} d="M9 4.5 12 3l3 1.5M9 19.5 12 21l3-1.5M3 9l1.5 1L3 11M21 9l-1.5 1L21 11M3 15l1.5-1L3 13M21 15l-1.5-1L21 13"/></>,
    pantry: <><rect {...p} x="4" y="3" width="16" height="18" rx="2"/><path {...p} d="M4 9h16M4 15h16"/></>,
    edit: <><path {...p} d="M4 20h4l10-10-4-4L4 16v4z"/><path {...p} d="m14 6 4 4"/></>,
    trash: <><path {...p} d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></>,
    arrow: <><path {...p} d="M5 12h14M13 6l6 6-6 6"/></>,
    crown: <><path {...p} d="M4 18h16M4 8l4 4 4-6 4 6 4-4-1 10H5L4 8z"/></>,
    party: <><path {...p} d="m4 20 4-12 8 8-12 4z"/><path {...p} d="M14 4v2M18 6l1.5-1.5M16 10h2"/></>,
    apple: <><path {...p} d="M12 7a4 4 0 0 1 4-4c0 2-2 4-4 4z"/><path {...p} d="M12 7a5 5 0 0 0-5 5c0 5 4 8 5 8s5-3 5-8a5 5 0 0 0-5-5z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block', flexShrink: 0 }}>
      {paths[name] || null}
    </svg>
  );
};

window.Icon = Icon;
