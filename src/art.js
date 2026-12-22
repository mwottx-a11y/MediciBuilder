// Hand-drawn SVG: icons in place of emoji, and profile portraits in the Quattrocento manner.
const P = {
  florin: '<circle cx="12" cy="12" r="10" fill="#e3b23c" stroke="#8a5d12" stroke-width="1.6"/><circle cx="12" cy="12" r="7.6" fill="none" stroke="#8a5d12" stroke-width=".7" stroke-dasharray="1 1"/><path d="M12 5.4c1.7 2 1.7 4 .4 6.3 2-1.9 4.6-1.6 4.6.3 0 1.4-1.6 1.7-2.3.9M12 5.4c-1.7 2-1.7 4-.4 6.3-2-1.9-4.6-1.6-4.6.3 0 1.4 1.6 1.7 2.3.9M9 13.6h6M12 11.5v6.3M12 14c-.2 1.8-1 2.8-2.4 3.3M12 14c.2 1.8 1 2.8 2.4 3.3" fill="none" stroke="#6b4308" stroke-width="1.3" stroke-linecap="round"/>',
  people: '<path d="M4 21c0-5 2.6-7.6 8-7.6s8 2.600 8 7.6z" fill="#9b2c22"/><path d="M7.600 9.500c0-3.600 1.600-6 4.400-6s4.600 2.200 4.600 5.600c0 3.300-1.900 5.700-4.500 5.700s-4.500-2-4.500-5.300z" fill="#eac39a"/><path d="M6.800 9.800C6 5 8.300 2 12.200 2c3.600 0 5.500 2.500 5.300 5.400-3 .5-5.700 0-7.300-1.400-.6 1.500-1.700 2.800-3.400 3.800z" fill="#5a3218"/>',
  bread: '<path d="M2.500 14.500C2.500 9 7 6 12 6s9.500 3 9.500 8.500c0 2.700-1.600 4-4 4h-11c-2.400 0-4-1.300-4-4z" fill="#d29446" stroke="#7a4a18" stroke-width="1.400"/><path d="M7.500 9l2 3.500M11.500 8l2 3.600M15.500 8.600l1.800 3.300" stroke="#7a4a18" stroke-width="1.500" stroke-linecap="round"/>',
  lamp: '<path d="M3 13.500c2 0 3 .3 4.200-1C8.500 11 10 10.500 13 10.500c4 0 6 1.600 6 4 0 2.800-2.500 4.500-6.500 4.500-5 0-6.500-3-9.500-5.500z" fill="#b8792a" stroke="#6b4210" stroke-width="1.200"/><path d="M18.500 13c2.500-.6 3.300 3.200-.4 3.600" fill="none" stroke="#6b4210" stroke-width="1.500"/><path d="M4.200 12.500C2.600 10.500 3 8 5 5c1.400 3 1.800 5.300.6 7.300z" fill="#f0a020"/><path d="M8.500 21h8" stroke="#6b4210" stroke-width="1.800" stroke-linecap="round"/>',
  laurel: '<g fill="#5d7f36" stroke="#38521c" stroke-width=".5"><path d="M12 21.500C6 20.500 3 15 4.500 6"/><ellipse cx="4.800" cy="7" rx="1.500" ry="3" transform="rotate(-8 4.800 7)"/><ellipse cx="3.500" cy="12" rx="1.500" ry="2.900" transform="rotate(-30 3.500 12)"/><ellipse cx="7.700" cy="10.500" rx="1.400" ry="2.700" transform="rotate(25 7.700 10.500)"/><ellipse cx="5" cy="16.700" rx="1.500" ry="2.800" transform="rotate(-55 5 16.700)"/><ellipse cx="9" cy="15" rx="1.400" ry="2.600" transform="rotate(5 9 15)"/><ellipse cx="19.200" cy="7" rx="1.500" ry="3" transform="rotate(8 19.200 7)"/><ellipse cx="20.500" cy="12" rx="1.500" ry="2.900" transform="rotate(30 20.500 12)"/><ellipse cx="16.300" cy="10.500" rx="1.400" ry="2.700" transform="rotate(-25 16.300 10.500)"/><ellipse cx="19" cy="16.700" rx="1.500" ry="2.800" transform="rotate(55 19 16.700)"/><ellipse cx="15" cy="15" rx="1.400" ry="2.600" transform="rotate(-5 15 15)"/></g><circle cx="12" cy="20.500" r="1.700" fill="#b8382f"/>',
  heart: '<path d="M12 21C5 16 2.500 12.500 2.500 8.500 2.500 5.500 4.600 3.500 7.200 3.500c2 0 3.800 1.200 4.800 3.200 1-2 2.800-3.200 4.800-3.200 2.600 0 4.700 2 4.700 5 0 4-2.500 7.500-9.500 12.500z" fill="#b3302a" stroke="#6b1410" stroke-width="1.200"/>',
  build: '<path d="M4 21V11l4-3 4 3v10z" fill="#e2c58d" stroke="currentColor" stroke-width="1.400"/><path d="M12 21v-6h8v6z" fill="#e2c58d" stroke="currentColor" stroke-width="1.400"/><path d="M3 11.500L8 7l5 4.500M11 15l5-3 5 3" fill="none" stroke="#c9562e" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 21v-4h2v4M15 21v-3h2v3" fill="currentColor"/>',
  book: '<path d="M3 5c3-1.300 6-1.300 9 .7 3-2 6-2 9-.7v14c-3-1.300-6-1.300-9 .7-3-2-6-2-9-.7z" fill="#f4e6c4" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 5.700v14" stroke="currentColor" stroke-width="1.300"/><path d="M5.500 9c1.500-.4 3-.3 4.300.3M5.500 12c1.500-.4 3-.3 4.300.3M14.200 9.300c1.500-.6 2.800-.7 4.300-.3M14.200 12.300c1.500-.6 2.800-.7 4.300-.3" fill="none" stroke="#8a5d30" stroke-width="1"/>',
  easel: '<path d="M7 3.500h10v10.500H7z" fill="#f4e6c4" stroke="currentColor" stroke-width="1.500"/><path d="M8.500 12.500l3-4.500 2 2.500 1-1.300 1.500 3.300z" fill="#5d7f36"/><circle cx="14.500" cy="6.600" r="1.200" fill="#c9562e"/><path d="M5 16.500h14M8.500 14L5 21.500M15.500 14l3.500 7.500M12 14v6" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/>',
  hand: '<path d="M4 13l3-2.500 4.500 1c1.600.3 1.700 2.300 0 2.400l-2 .1 5.500.2 4-2.800c1.500-.9 2.800.8 1.700 2L16 18c-.8.7-1.500 1-2.600 1H7l-3 2z" fill="#eac39a" stroke="currentColor" stroke-width="1.300" stroke-linejoin="round"/><circle cx="13.500" cy="6" r="3.600" fill="#e3b23c" stroke="#8a5d12" stroke-width="1.200"/>',
  menu: '<path d="M12 2.500l2 4.200 4.600-1-1 4.600 4.200 2-4.200 2 1 4.600-4.600-1-2 4.200-2-4.200-4.600 1 1-4.600-4.200-2 4.200-2-1-4.600 4.600 1z" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/><circle cx="12" cy="12.300" r="2.600" fill="currentColor"/>',
  glass: '<path d="M5 2.500h14M5 21.500h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 3v3.500c0 2.500 3.500 4 3.500 5.500S7 15 7 17.500V21h10v-3.500c0-2.500-3.500-4-3.500-5.500S17 9 17 6.500V3z" fill="#fbf0d2" stroke="currentColor" stroke-width="1.300"/><path d="M8.500 6.500c1 1.800 3.500 3 3.500 5 0-2 2.500-3.200 3.500-5zM8.300 20c.4-2.500 2.700-3 3.700-4.500 1 1.500 3.300 2 3.700 4.500z" fill="#d39a3a"/>',
  close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>',
  turn: '<path d="M19 12a7 7 0 1 1-2.200-5.100M17.500 2.500v5h-5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>',
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="1.500" fill="#b99a62" stroke="currentColor" stroke-width="1.300"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.800"/><circle cx="12" cy="15" r="1.500" fill="currentColor"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="2.500" fill="#f4ecd8" stroke="currentColor" stroke-width="1.500"/><circle cx="8.500" cy="8.500" r="1.500" fill="currentColor"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/><circle cx="15.500" cy="15.500" r="1.500" fill="currentColor"/>',
  tower: '<path d="M8 21V8H6.500V3.500h2.200v2h2.200v-2h2.200v2h2.200v-2h2.200V8H16v13z" fill="#8c3b34" stroke="#4a1512" stroke-width="1.200"/><path d="M11 12h2v3h-2z" fill="#2a0c0a"/>',
  dome: '<path d="M4 20.500h16M5.500 20v-5h13v5M6.500 15C6.500 9 9 6.500 12 5c3 1.500 5.500 4 5.500 10z" fill="#c9562e" stroke="currentColor" stroke-width="1.300"/><path d="M12 5v10M9 8c-.7 2-1 4.500-1 7M15 8c.7 2 1 4.500 1 7" stroke="#fbf0d2" stroke-width="1"/><path d="M11 5V3h2v2" fill="#fbf0d2" stroke="currentColor"/>',
  home: '<path d="M3 11.500L12 4l9 7.500M5.500 10v10h13V10" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
  check: '<path d="M4.500 12.500l5 5L19.500 6.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
};
export const icon = (id, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[id] ?? ''}</svg>`;

// The Medici arms: six balls on gold, the top one blue with the lilies of France
export const STEMMA = `<svg class="stemma" viewBox="0 0 100 120" aria-hidden="true"><path d="M50 116C18 98 8 76 8 46 8 28 12 14 16 6c10 5 22 5 34-2 12 7 24 7 34 2 4 8 8 22 8 40 0 30-10 52-42 70z" fill="#e0b040" stroke="#6b3f10" stroke-width="4"/><circle cx="50" cy="26" r="11" fill="#35568c" stroke="#1c2f52" stroke-width="2"/><path d="M50 19v14M45 24c0 5 10 5 10 0" stroke="#f0cf6a" stroke-width="2" fill="none"/>${[[25, 40], [75, 40], [25, 68], [75, 68], [50, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.500" fill="#a82a22" stroke="#5c100c" stroke-width="2"/><circle cx="${x - 3}" cy="${y - 4}" r="2.500" fill="#e58a72"/>`).join('')}</svg>`;

// ── portraits ── all in profile, facing right
const SKIN = { fair: ['#efc9a2', '#d9a578'], olive: ['#dfb185', '#bf8a5c'], ruddy: ['#eab795', '#cd8362'], dark: ['#c08a5e', '#9a6640'], pale: ['#eed8bd', '#cfae8a'] };
// nose: length, hook: bridge bump, chin, brow, lip; hair/hat/beard styles
const WHO = {
  giovanni: { skin: 'olive', nose: 4, hook: 2, chin: 1, hair: 'short', hc: '#8b7a68', hat: 'cappuccio', c1: '#9b2c22', robe: '#7a1f1a', old: 1 },
  piccarda: { skin: 'fair', nose: 1, chin: 0, hair: 'none', hat: 'veil', c1: '#f3ead8', robe: '#4a5d3a', lady: 1, old: 1 },
  cosimo: { skin: 'olive', nose: 6, hook: 3, chin: 1, hair: 'short', hc: '#4a3728', hat: 'berretto', c1: '#a3281f', robe: '#a3281f', old: 1 },
  contessina: { skin: 'fair', nose: 2, chin: 1, hair: 'bun', hc: '#6b3f20', hat: 'net', c1: '#d8ae4a', robe: '#35568c', lady: 1 },
  lorenzo: { skin: 'olive', nose: 6, hook: -3, chin: 5, lip: 2, hair: 'bob', hc: '#1f1712', robe: '#7c2430' },
  lucrezia: { skin: 'fair', nose: 3, hook: -1, chin: 3, hair: 'bun', hc: '#2c1c14', hat: 'net', c1: '#c4503a', robe: '#3f2a4a', lady: 1 },
  tessa: { skin: 'ruddy', nose: 2, chin: 2, hair: 'none', hat: 'kerchief', c1: '#e6dcc4', robe: '#8a6a45', lady: 1, plump: 1 },
  maso: { skin: 'pale', nose: 5, hook: 3, chin: 3, hair: 'short', hc: '#cfc6b8', hat: 'cappuccio', c1: '#23262e', robe: '#2c3140', beard: 'point', old: 1 },
  rinaldo: { skin: 'olive', nose: 4, hook: 2, chin: 4, hair: 'bob', hc: '#5c3a20', hat: 'berretto', c1: '#22252e', robe: '#39424f', brow: 2 },
  pazzi: { skin: 'pale', nose: 3, chin: 2, hair: 'long', hc: '#b98a44', robe: '#28406b', brow: 2 },
  savonarola: { skin: 'dark', nose: 9, hook: 5, chin: 1, lip: 3, hair: 'none', hat: 'cowl', c1: '#17161a', robe: '#17161a', brow: 2 },
  brunelleschi: { skin: 'ruddy', nose: 4, hook: 1, chin: -1, hair: 'bald', hc: '#8c7a66', robe: '#6b4a2a', old: 1, brow: 2 },
  ghiberti: { skin: 'ruddy', nose: 2, chin: 0, hair: 'bald', hc: '#b5a48c', robe: '#4c5a34', plump: 1, old: 1 },
  masaccio: { skin: 'olive', nose: 3, chin: 2, hair: 'curly', hc: '#2c1c12', robe: '#8c3b20' },
  donatello: { skin: 'ruddy', nose: 3, chin: 1, hair: 'short', hc: '#8f8374', hat: 'turban', c1: '#dcd2b8', robe: '#5a4a3a', beard: 'full', old: 1 },
  lippi: { skin: 'ruddy', nose: 2, chin: 1, lip: 2, hair: 'tonsure', hc: '#5a3a22', robe: '#efe6d2', plump: 1 },
  angelico: { skin: 'fair', nose: 2, chin: 0, hair: 'tonsure', hc: '#8a7258', robe: '#f3ecdc' },
  verrocchio: { skin: 'olive', nose: 3, chin: 1, hair: 'curly', hc: '#3b2818', hat: 'berretto', c1: '#1f1d22', robe: '#26242a', plump: 1 },
  botticelli: { skin: 'fair', nose: 3, chin: 3, lip: 1, hair: 'long', hc: '#a8703a', robe: '#c08a34' },
  leonardo: { skin: 'fair', nose: 3, chin: 1, hair: 'long', hc: '#b59a76', hat: 'berretto', c1: '#5a2c3c', robe: '#b0647a', beard: 'long' },
  raffaello: { skin: 'fair', nose: 1, chin: 0, hair: 'long', hc: '#3c2616', hat: 'berretto', c1: '#17161a', robe: '#1f2026' },
  michelangelo: { skin: 'dark', nose: 1, hook: -5, chin: 1, hair: 'curly', hc: '#1e1712', robe: '#5a5048', beard: 'full', brow: 3 },
  cossa: { skin: 'ruddy', nose: 4, chin: 2, hair: 'none', hat: 'cardinal', c1: '#b3241c', robe: '#b3241c', plump: 1 },
  bishop: { skin: 'pale', nose: 3, chin: 0, hair: 'none', hat: 'mitre', c1: '#f3ead2', robe: '#6a4684', plump: 1, old: 1 },
  pope: { skin: 'pale', nose: 5, hook: 2, chin: 0, hair: 'none', hat: 'tiara', c1: '#f0e4c4', robe: '#c8a040', old: 1 },
  greek: { skin: 'olive', nose: 6, hook: 1, chin: 0, hair: 'long', hc: '#4c3220', hat: 'greek', c1: '#efe2c0', robe: '#2f6a62', beard: 'long' },
  scholar: { skin: 'pale', nose: 3, chin: -1, hair: 'long', hc: '#cbb98e', hat: 'berretto', c1: '#a3281f', robe: '#a3281f' },
  vespasiano: { skin: 'olive', nose: 4, chin: 0, hair: 'short', hc: '#6a5a4a', hat: 'cappuccio', c1: '#35506b', robe: '#35506b', old: 1 },
  clarice: { skin: 'fair', nose: 2, chin: 0, hair: 'bun', hc: '#b5622a', hat: 'net', c1: '#efe2c0', robe: '#8c2f3c', lady: 1 },
  notary: { skin: 'pale', nose: 6, hook: 1, chin: -1, hair: 'short', hc: '#4a3a2c', hat: 'cappuccio', c1: '#3a332c', robe: '#3a332c' },
  farmer: { skin: 'dark', nose: 4, hook: 2, chin: 2, hair: 'short', hc: '#8a7a66', hat: 'straw', c1: '#d9b45b', robe: '#7a6a3c', old: 1 },
  machiavelli: { skin: 'olive', nose: 3, chin: -1, lip: -1, hair: 'short', hc: '#1f1814', robe: '#7c1f1c' },
};

export function portrait(id, cls = '') {
  const w = WHO[id] ?? WHO.notary, [sk, sh] = SKIN[w.skin];
  const n = 72 + (w.nose ?? 2), hk = w.hook ?? 0, ch = 67 + (w.chin ?? 0), lp = 70 + (w.lip ?? 0), pl = w.plump ? 5 : 0;
  const face = `M35 100 L35 74 C28 66 25 56 27 44 C29 29 42 22 53 24 C62 25 66 31 66 40 C66 43 67.500 45 67 48 Q${69 + hk} 53 ${n} 59 Q${n} 62 68 62.500 L${lp} 66 Q${lp} 68.500 ${lp - 3.500} 69 L${lp - .5} 71 Q${lp - .5} 73.500 ${lp - 3} 74.500 Q${ch + 1.500} 78 ${ch} 82 C${ch - 3} ${87 + pl} 57 ${86 + pl} 53 ${85 + pl} L56 100 Z`;
  const eyeY = 48;
  const eye = `<path d="M56 ${eyeY} Q60.500 ${eyeY - 3.500} 65 ${eyeY - .5} Q61 ${eyeY + 2} 56 ${eyeY}Z" fill="#fbf4e4"/><circle cx="62" cy="${eyeY - .6}" r="1.900" fill="#2c1a10"/><path d="M54.500 ${eyeY - .3} Q60 ${eyeY - 4.600} 65.500 ${eyeY - 1}" fill="none" stroke="#3a2010" stroke-width="1.300" stroke-linecap="round"/><path d="M55 ${eyeY - 6 + (w.brow ?? 0)} Q60 ${eyeY - 9} 66 ${eyeY - 6.500 + (w.brow ?? 0) * 1.200}" fill="none" stroke="${w.hair === 'none' ? '#5a4030' : w.hc ?? '#4a3020'}" stroke-width="${w.lady ? 1 : 1.900}" stroke-linecap="round"/>`;
  const mouth = `<path d="M62 ${68.600 - (w.lady ? .5 : 0)} Q65.500 69.500 ${lp - 1.500} 68.500" fill="none" stroke="#8a3a2c" stroke-width="1.500" stroke-linecap="round"/><path d="M${n - 5} 61.500 q-2.500 1 -3 -1.200" fill="none" stroke="${sh}" stroke-width="1.300"/>`;
  const wrinkles = w.old ? `<path d="M60 62 Q58.500 66 60.500 70M55 52.500 q2.500 2.500 5.500 1.800M59 33.500 q3 -.6 5.500 .8M58.500 36.800 q3 -.6 6 .8" fill="none" stroke="${sh}" stroke-width="1"/>` : '';
  const shade = `<path d="M35 100 L35 74 L40 80 C46 88 52 ${86 + pl} 57 ${86 + pl} L56 100Z" fill="${sh}" opacity=".75"/><path d="M50 60 q5 6 3 14" fill="none" stroke="${sh}" stroke-width="1.200" opacity=".6"/>`;
  const ear = ['short', 'bald', 'tonsure', 'none'].includes(w.hair) && !['veil', 'kerchief', 'cowl'].includes(w.hat) ? `<path d="M42 50 q6 -4 6 3 q-1 7 -5 7z" fill="${sk}" stroke="${sh}" stroke-width="1.200"/>` : '';
  const hc = w.hc ?? '#4a3020';
  const hair = {
    none: '', bald: `<path d="M27 46 C23 58 28 70 36 76 L42 62 L41 50 L47 48 L46 43 C38 45 32 42 27 46Z" fill="${hc}"/>`,
    short: `<path d="M26 58 C21 30 40 17 56 21 C64 23 67 29 66 35 C58 30 52 33 49 42 L46 50 L41 52 L42 64 L36 72 C30 68 27 64 26 58Z" fill="${hc}"/>`,
    bob: `<path d="M23 74 C18 40 28 18 50 18 C62 18 67 24 67 38 C61 34 56 33 53 36 C54 50 53 62 52 76 C42 81 30 80 23 74Z" fill="${hc}"/><path d="M29 72 C26 50 32 30 46 24M38 76 C37 56 39 42 46 32M46 77 C46 62 47 52 48 42" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.500"/>`,
    long: `<path d="M21 96 C13 60 20 18 49 18 C62 18 68 25 67 39 C62 32 56 32 52 36 C54 54 49 66 53 82 C48 92 34 100 21 96Z" fill="${hc}"/><path d="M27 92 C22 60 30 32 46 25M37 92 C32 66 38 44 47 32M46 86 C42 70 48 56 47 42" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.500"/>`,
    curly: `<g fill="${hc}">${[[30, 34, 9], [38, 25, 9], [48, 21, 9], [58, 23, 8], [63, 29, 5], [26, 45, 9], [27, 57, 9], [31, 67, 8], [40, 38, 10], [38, 50, 8], [37, 60, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.300">${[[30, 34], [38, 25], [48, 21], [26, 45], [28, 57], [40, 38]].map(([x, y]) => `<path d="M${x - 4} ${y} a4 4 0 0 1 7 -3"/>`).join('')}</g>`,
    tonsure: `<path d="M26 50 C24 40 28 34 34 33 C44 38 56 36 66 32 C67 36 66.500 39 66 41 C58 39 52 41 49 46 L42 50 L42 62 L36 70 C30 66 27 58 26 50Z" fill="${hc}"/>`,
    bun: `<path d="M24 52 C22 32 36 19 52 21 C60 22 64 26 65 31 C56 30 50 36 47 46 C45 56 42 62 37 68 C29 66 25 60 24 52Z" fill="${hc}"/><circle cx="25" cy="47" r="12" fill="${hc}"/><path d="M52 23 C42 26 36 36 36 50M44 22 C33 27 29 40 31 56" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.500"/><path d="M45 48 q-3 14 -9 20" stroke="${hc}" stroke-width="3" fill="none"/>`,
  }[w.hair ?? 'short'];
  const c = w.c1;
  const hat = {
    cappuccio: `<path d="M24 34 C10 40 8 66 14 92 L26 94 C24 74 26 54 34 42Z" fill="${c}"/><path d="M24 34 C10 40 8 66 14 92 L18 92 C14 70 16 52 28 40Z" fill="#000" opacity=".2"/><path d="M30 26 C34 8 58 8 63 22Z" fill="${c}"/><rect x="21" y="19" width="50" height="16" rx="8" fill="${c}" transform="rotate(-7 46 27)"/><path d="M27 30 q4 -9 8 -8M39 29 q4 -9 8 -8M51 27 q4 -9 8 -8" stroke="#000" stroke-opacity=".28" stroke-width="2" fill="none"/>`,
    berretto: `<path d="M25 33 C22 12 40 7 52 10 C64 12 69 20 67 28 Z" fill="${c}"/><path d="M24 36 C38 34 54 32 68 27 L67.500 21 C54 27 38 29 25 29Z" fill="${c}"/><path d="M24 36 C38 34 54 32 68 27 L67.500 21 C54 27 38 29 25 29Z" fill="#000" opacity=".25"/>`,
    turban: `<path d="M25 36 C18 16 38 5 54 10 C68 14 70 24 67 31 C52 28 38 32 25 36Z" fill="${c}"/><path d="M27 32 C36 20 50 14 66 20M25 26 C34 14 46 10 58 11M34 33 C42 26 54 22 67 26" fill="none" stroke="#8a7a58" stroke-width="1.500"/>`,
    veil: `<path d="M20 98 C10 60 18 16 48 15 C60 15 65 20 65 28 C54 28 50 36 49 48 C48 68 46 84 40 98Z" fill="${c}"/><path d="M27 96 C20 62 27 32 46 22M36 96 C36 72 36 46 50 30" fill="none" stroke="#bfae8c" stroke-width="1.300"/>`,
    kerchief: `<path d="M22 72 C14 40 26 14 50 15 C62 16 67 23 67 32 C56 28 51 34 49 46 L46 62 L52 84 C44 88 28 84 22 72Z" fill="${c}"/><path d="M24 70 L10 80 L20 84 L30 78Z" fill="${c}"/><path d="M28 66 C24 44 32 28 48 22M38 76 C36 56 38 42 48 32" fill="none" stroke="#a8966f" stroke-width="1.300"/>`,
    net: `<path d="M23 38 C27 22 40 17 53 20 L48 30 C38 31 32 40 32 52 C26 50 23 44 23 38Z" fill="${c}" opacity=".55"/><path d="M53 21 C44 25 38 34 37 46" fill="none" stroke="${c}" stroke-width="2.500" stroke-dasharray="1.500 3" stroke-linecap="round"/><circle cx="55" cy="22" r="2.300" fill="#f6ecd6" stroke="${c}"/>`,
    cowl: `<path d="M16 104 C6 60 14 10 50 9 C66 10 75 20 73 33 C64 24 56 28 53 38 C50 54 50 74 58 92 L46 106Z" fill="${c}"/><path d="M26 98 C18 62 24 28 46 18" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>`,
    cardinal: `<path d="M26 60 C22 40 30 24 48 22 L66 26 L64 32 C52 32 46 42 45 62 L38 74Z" fill="${c}"/><ellipse cx="47" cy="24" rx="36" ry="6.500" fill="${c}"/><ellipse cx="47" cy="25.500" rx="36" ry="5" fill="#000" opacity=".22"/><path d="M30 23 C31 9 62 9 64 23Z" fill="${c}"/><path d="M26 28 q-6 30 2 56M31 28 q-4 28 4 60" stroke="#8c1a14" stroke-width="1.800" fill="none"/>`,
    mitre: `<path d="M25 36 L30 6 L48 -6 L63 8 L67 30 C52 28 38 32 25 36Z" fill="${c}" stroke="#c8a040" stroke-width="2"/><path d="M46 -3 L46 31M26 32 C38 28 52 25 66 26" stroke="#c8a040" stroke-width="3" fill="none"/><circle cx="46" cy="14" r="3" fill="#a3281f"/><path d="M25 36 L18 78 L27 80 L32 38Z" fill="${c}" stroke="#c8a040"/>`,
    tiara: `<path d="M26 37 C22 14 34 -6 47 -8 C60 -6 69 12 67 30 C52 28 38 32 26 37Z" fill="${c}" stroke="#c8a040" stroke-width="1.500"/><path d="M26 34 C38 28 52 25 67 27M27 21 C38 16 54 13 66 16M32 8 C40 4 52 2 61 5" stroke="#d8a830" stroke-width="4.500" fill="none"/><path d="M26 34 C38 28 52 25 67 27M27 21 C38 16 54 13 66 16" stroke="#a3281f" stroke-width="1.600" stroke-dasharray="2 5" fill="none"/><circle cx="47" cy="-9" r="3" fill="#d8a830"/><path d="M26 37 L19 76 L27 78 L33 39Z" fill="${c}" stroke="#c8a040"/>`,
    greek: `<path d="M27 32 C27 8 60 4 64 24Z" fill="#a3281f"/><path d="M14 36 C30 32 60 26 88 20 C78 32 50 36 14 36Z" fill="${c}" stroke="#a88a4a" stroke-width="1.200"/>`,
    straw: `<path d="M30 28 C30 10 58 8 62 24Z" fill="${c}"/><path d="M8 36 C28 26 60 20 86 24 C74 32 40 34 8 36Z" fill="${c}" stroke="#9a7830" stroke-width="1.200"/><path d="M30 27 C40 23 52 21 62 22" stroke="#7a3a20" stroke-width="3" fill="none"/>`,
  }[w.hat] ?? '';
  const beard = {
    point: `<path d="M48 66 C50 74 58 70 ${lp - 3} 71 Q${ch + 5} 80 ${ch + 3} 96 C58 92 50 82 48 66Z" fill="${hc}"/>`,
    full: `<path d="M44 56 C46 66 54 66 61 65 Q66 63.500 ${lp} 65.500 L${lp - 5} 69 L${lp + 1} 71 Q${ch + 8} 82 ${ch + 1} 92 C56 95 44 84 43 68Z" fill="${hc}"/>`,
    long: `<path d="M43 56 C46 66 54 66 61 65 Q66 63.500 ${lp} 65.500 L${lp - 5} 69 L${lp + 1} 71 Q${ch + 9} 88 ${ch - 2} 110 C54 108 44 90 42 68Z" fill="${hc}"/><path d="M52 72 C54 84 58 94 62 102M60 74 C61 84 64 92 65 98" stroke="#fff" stroke-opacity=".22" stroke-width="1.400" fill="none"/>`,
  }[w.beard] ?? '';
  const robe = `<path d="M4 122 C6 100 20 93 34 91 Q46 100 57 92 C76 95 90 104 94 122Z" fill="${w.robe}"/><path d="M34 91 Q46 100 57 92 L59 97 Q46 106 31 96Z" fill="${w.lady ? '#e8c66a' : '#f3ead8'}"/><path d="M22 104 q4 10 2 18M72 102 q-2 10 2 20" stroke="#000" stroke-opacity=".22" stroke-width="2.500" fill="none"/>${w.lady ? '<g fill="#fbf4e4" stroke="#b8a27a" stroke-width=".5">' + [[38, 93], [42, 95.500], [46, 96.500], [50, 95.500], [54, 93]].map(([x, y]) => `<circle cx="${x}" cy="${y - 5}" r="1.800"/>`).join('') + '</g>' : ''}`;
  const k = 'p' + id;
  const flourish = '<g fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="1.500"><path d="M80 20c8 6 8 16 0 22M88 14c10 10 10 30-2 42M12 18c-6 6-6 12 0 18"/></g>';
  return `<svg class="portrait ${cls}" viewBox="0 0 100 116" role="img"><defs><clipPath id="${k}"><path d="M2 116V48C2 18 24 -2 50 -2S98 18 98 48V116Z"/></clipPath><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28496b"/><stop offset="1" stop-color="#5f8a92"/></linearGradient></defs>
  <g clip-path="url(#${k})"><rect x="0" y="-4" width="100" height="122" fill="url(#${k}g)"/>${flourish}<g transform="translate(5 16) scale(.94)">${w.hair === 'long' || w.hair === 'bob' ? '' : ''}<path d="${face}" fill="${sk}"/>${shade}${ear}${wrinkles}${eye}${mouth}${w.lady ? `<circle cx="59" cy="60" r="4.500" fill="#d8674a" opacity=".22"/>` : ''}${robe}${beard}${hair}${hat}</g></g>
  <path d="M3 115V48C3 19 25 1 50 1S97 19 97 48V115Z" fill="none" stroke="#c9982f" stroke-width="4"/><path d="M6 115V48C6 21 27 4 50 4S94 21 94 48V115" fill="none" stroke="#6b4210" stroke-width="1"/></svg>`;
}
export const CAST_IDS = Object.keys(WHO);
