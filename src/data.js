// Rules content: buildings, inventions, artists, deeds, city patterns, chapters.
// One spatial rule for the whole game: a building reacts to neighbours within REACH tiles.
export const REACH = 2;
export const LIKE_CAP = 4;            // at most this many neighbours of one kind count

// stats: g florins/turn · s splendour · i ingegno/turn · f favour/turn · p people (+ housed, − employed) · b bread (+ grown, − eaten)
export const STAT = {
  g: { name: 'Florins', icon: 'florin' },
  p: { name: 'People', icon: 'people' },
  b: { name: 'Bread', icon: 'bread' },
  i: { name: 'Ingegno', icon: 'lamp' },
  s: { name: 'Splendour', icon: 'laurel' },
  f: { name: 'Favour', icon: 'heart' },
};

export const TAGS = {
  river: 'the Arno', home: 'homes', farm: 'farms', cloth: 'cloth workshops', dye: 'dyers', market: 'markets', bank: 'banks',
  church: 'churches', learn: 'schools & libraries', art: 'botteghe', garden: 'greenery', piazza: 'piazzas', fountain: 'fountains',
  statue: 'statues', palace: 'palaces', trade: 'warehouses', mill: 'mills', charity: 'hospitals', rival: 'rival towers',
};

export const CATS = [
  { id: 'live', name: 'Homes & Bread' },
  { id: 'work', name: 'Trade' },
  { id: 'soul', name: 'Church & Learning' },
  { id: 'fair', name: 'Beauty' },
];

const B = [
  // ── Homes & bread ──
  { id: 'casa', name: 'Casa', cat: 'live', size: 1, cost: 10, tag: 'home', main: 'g', p: 4, b: -2, g: 1, likes: { market: 1, fountain: 1, garden: 1, dye: -1 },
    desc: 'Four Florentines, one roof, no privacy.' },
  { id: 'podere', name: 'Podere', cat: 'live', size: 2, cost: 14, tag: 'farm', main: 'b', b: 6, likes: { river: 2, farm: 1 },
    desc: 'Wheat, olives, and a live-in farmer who is certain it will not rain.' },
  { id: 'casaTorre', name: 'Casa-Torre', cat: 'live', size: 1, cost: 26, tag: 'home', main: 'g', p: 9, b: -4, g: 2, tech: 'torri', likes: { market: 1, fountain: 1, garden: 1, dye: -1 },
    desc: 'Built upward so you can look down on the neighbours.' },
  { id: 'granaio', name: 'Granaio', cat: 'live', size: 1, cost: 34, tag: 'farm', main: 'b', p: -1, b: 5, tech: 'granai', likes: { farm: 2, market: 1 },
    desc: 'A full granary is worth more than a full armoury.' },
  { id: 'vigna', name: 'Vigna', cat: 'live', size: 2, cost: 48, tag: 'farm', main: 'g', p: -2, b: 3, g: 6, tech: 'vino', likes: { garden: 1, farm: 1 },
    desc: 'Vineyard. The wine is taxed at the gate, so the gate is popular with nobody.' },
  { id: 'palazzo', name: 'Palazzo', cat: 'live', size: 2, cost: 150, tag: 'palace', main: 's', p: 10, b: -4, g: 8, s: 14, tech: 'palazzi', likes: { garden: 2, piazza: 3, statue: 3, palace: -4, dye: -4 },
    desc: 'A rich family\'s palace. Two of them side by side is how feuds begin.' },

  // ── Trade ──
  { id: 'lana', name: 'Wool Workshop', it: 'Lanificio', cat: 'work', size: 1, cost: 16, tag: 'cloth', main: 'g', p: -3, g: 4, likes: { river: 2, dye: 2, mill: 3, church: -1 },
    desc: 'English wool in, Florentine cloth out. Washing it takes a river.' },
  { id: 'mercato', name: 'Market', it: 'Mercato', cat: 'work', size: 1, cost: 20, tag: 'market', main: 'g', p: -2, g: 2, likes: { home: 1, piazza: 2, market: -2 },
    desc: 'Eels, onions, gossip. Mostly gossip.' },
  { id: 'banco', name: 'Medici Bank', it: 'Banco', cat: 'work', size: 1, cost: 40, tag: 'bank', main: 'g', p: -2, g: 7, likes: { market: 2, palace: 2, trade: 2, bank: -2 },
    desc: 'A table, a green cloth, a ledger. It is not usury if you call it an exchange.' },
  { id: 'tintoria', name: 'Dyers', it: 'Tintoria', cat: 'work', size: 1, cost: 30, tag: 'dye', main: 'g', p: -2, g: 4, tech: 'tinta', likes: { river: 2, cloth: 1, home: -1 },
    desc: 'Kermes red, woad blue, and a smell you can lean on.' },
  { id: 'fondaco', name: 'Warehouse', it: 'Fondaco', cat: 'work', size: 1, cost: 55, tag: 'trade', main: 'g', p: -3, g: 9, tech: 'cambiali', likes: { river: 3, cloth: 2, market: 1 },
    desc: 'Bales for Bruges, Geneva and London.' },
  { id: 'gualchiera', name: 'Fulling Mill', it: 'Gualchiera', cat: 'work', size: 1, cost: 65, tag: 'mill', main: 'g', p: -2, g: 8, tech: 'mulini', shore: true, likes: { cloth: 2, farm: 1, home: -1 },
    desc: 'The Arno pounds the cloth so nobody has to tread it in stale urine.' },
  { id: 'setificio', name: 'Silk Workshop', it: 'Setificio', cat: 'work', size: 1, cost: 95, tag: 'cloth', main: 'g', p: -4, g: 16, tech: 'seta', likes: { garden: 2, dye: 2, palace: 2 },
    desc: 'Mulberry leaves go in one end of the worm, brocade comes out of Florence.' },

  // ── Church & learning ──
  { id: 'cappella', name: 'Chapel', it: 'Cappella', cat: 'soul', size: 1, cost: 18, tag: 'church', main: 's', p: -1, s: 2, f: 1, likes: { home: 1, garden: 1, market: -1 },
    desc: 'The people love you a little more every turn it stands.' },
  { id: 'scuola', name: 'Abacus School', it: 'Scuola d\'Abaco', cat: 'soul', size: 1, cost: 18, tag: 'learn', main: 'i', p: -1, i: 2, likes: { bank: 1, learn: 1, market: -1 },
    desc: 'Where merchants\' sons learn fractions and how to hide them.' },
  { id: 'convento', name: 'Friary', it: 'Convento', cat: 'soul', size: 2, cost: 50, tag: 'church', main: 's', p: -2, b: 2, s: 7, i: 1, f: 1, tech: 'frati', likes: { garden: 2, learn: 2, market: -2 },
    desc: 'Franciscans, sworn to poverty, in a rather nice cloister.' },
  { id: 'biblioteca', name: 'Library', it: 'Biblioteca', cat: 'soul', size: 1, cost: 70, tag: 'learn', main: 'i', p: -2, i: 5, s: 3, tech: 'umanesimo', likes: { church: 1, learn: 1, garden: 1, market: -2 },
    desc: 'Cicero, Plato, and one very bored cat.' },
  { id: 'chiesa', name: 'Church', it: 'Chiesa', cat: 'soul', size: 2, cost: 90, tag: 'church', main: 's', p: -2, s: 12, f: 2, tech: 'parrocchie', likes: { piazza: 3, bank: 2, home: 1, church: -2 },
    desc: 'Loves having banks nearby. Guilty money builds the best naves.' },
  { id: 'ospedale', name: 'Foundling Hospital', it: 'Ospedale', cat: 'soul', size: 2, cost: 110, tag: 'charity', main: 's', p: -3, s: 10, f: 4, tech: 'innocenti', likes: { home: 1, piazza: 3, church: 2 },
    desc: 'No child turned away. Even your enemies fall quiet walking past.' },
  { id: 'accademia', name: 'Platonic Academy', it: 'Accademia', cat: 'soul', size: 2, cost: 190, tag: 'learn', main: 'i', p: -3, i: 12, s: 8, tech: 'platone', likes: { garden: 2, learn: 2, palace: 1 },
    desc: 'Dinner, wine, and an argument about the soul that never ends.' },
  { id: 'stamperia', name: 'Printing House', it: 'Stamperia', cat: 'soul', size: 1, cost: 170, tag: 'learn', main: 'i', p: -3, i: 9, g: 8, tech: 'stampa', likes: { learn: 2, market: 2, church: 1 },
    desc: 'A thousand copies, no scribes, and every misprint identical.' },

  // ── Beauty ──
  { id: 'cipresso', name: 'Cypress', it: 'Cipresso', cat: 'fair', size: 1, cost: 4, easy: true, tag: 'garden', main: 's', s: 1, likes: { church: 1 },
    desc: 'Homes, churches and palaces all like a bit of green.' },
  { id: 'piazza', name: 'Piazza', cat: 'fair', size: 1, cost: 9, easy: true, tag: 'piazza', main: 's', s: 1, likes: { church: 2, market: 1, palace: 2, piazza: 1 },
    desc: 'The most useful thing a city can build is nothing, nicely paved.' },
  { id: 'giardino', name: 'Garden', it: 'Giardino', cat: 'fair', size: 1, cost: 24, tag: 'garden', main: 's', s: 4, tech: 'mezzadria', likes: { home: 1, palace: 3, fountain: 2 },
    desc: 'Box hedges, roses, and somewhere to conduct an affair.' },
  { id: 'bottega', name: 'Bottega', cat: 'fair', size: 1, cost: 34, tag: 'art', main: 's', p: -2, s: 3, i: 1, tech: 'botteghe', likes: { art: 2, church: 1, palace: 1, piazza: 1 },
    desc: 'An artist\'s workshop. Each bottega lets one master work for you at a time.' },
  { id: 'fontana', name: 'Fountain', it: 'Fontana', cat: 'fair', size: 1, cost: 40, tag: 'fountain', main: 's', s: 5, f: 0.5, tech: 'acqua', likes: { home: 1, piazza: 3, garden: 1, fountain: -3 },
    desc: 'Clean water. Homes adore it.' },
  { id: 'statua', name: 'Statue', it: 'Statua', cat: 'fair', size: 1, cost: 60, tag: 'statue', main: 's', s: 8, tech: 'prospettiva', likes: { piazza: 4, palace: 2, fountain: 2, statue: -2 },
    desc: 'A saint, a hero, or a hero posing as a saint to get past the bishop.' },
  { id: 'loggia', name: 'Loggia', cat: 'fair', size: 2, cost: 160, tag: 'piazza', main: 's', s: 24, tech: 'ordini', likes: { statue: 5, piazza: 3, palace: 3, market: 2 },
    desc: 'Arches for weddings, speeches, and getting out of the rain.' },
];

// Standing at the start of the game, or raised by special means. Never in the build menu.
const FIXED = [
  { id: 'palazzoVecchio', name: 'Palazzo della Signoria', size: 2, tag: 'palace', main: 's', s: 4, fixed: true, desc: 'Seat of the Republic, where nine elected men are locked in for two months at a time to govern Florence. You hold no office here. That is the trick of it.' },
  { id: 'duomo', name: 'Santa Maria del Fiore', size: 3, tag: 'church', main: 's', s: 4, fixed: true, desc: 'The cathedral.' },
  { id: 'battistero', name: 'The Baptistery', size: 2, tag: 'church', main: 's', s: 4, fixed: true, desc: 'Every Florentine is baptised here. A bean goes in the box for each: black for a boy, white for a girl.' },
  { id: 'pontevecchio', name: 'Ponte Vecchio', size: 1, tag: 'market', main: 'g', g: 0, fixed: true, bridge: true, desc: 'Rebuilt after the great flood of 1333. Butchers for now. The goldsmiths come later, and smell better.' },
  { id: 'torreAlbizzi', name: 'Albizzi Tower', size: 1, tag: 'rival', main: 's', rival: true, desc: 'A rival clan has moved in. Everything within two tiles loses 2.' },
  { id: 'torrePazzi', name: 'Pazzi House', size: 1, tag: 'rival', main: 's', rival: true, desc: 'Older money than yours, and they mention it. Everything within two tiles loses 2.' },
  { id: 'rogo', name: 'Bonfire of the Piagnoni', size: 1, tag: 'rival', main: 's', rival: true, desc: 'Savonarola\'s "weepers" have stacked a pyre for vanities. Everything within two tiles loses 2.' },
  // masterpieces
  { id: 'brancacci', name: 'Brancacci Chapel', size: 1, tag: 'church', main: 's', s: 18, f: 1, work: true, likes: { church: 2, piazza: 2, home: 1 }, desc: 'Masaccio\'s frescoes. Painted people finally cast shadows, and every painter in Florence comes to copy them.' },
  { id: 'davidBronzo', name: 'Donatello\'s David', size: 1, tag: 'statue', main: 's', s: 28, work: true, likes: { palace: 6, garden: 3, piazza: 3 }, desc: 'Bronze, naked but for a hat and boots. The hat raises more questions than it answers.' },
  { id: 'sanmarco', name: 'San Marco', size: 2, tag: 'church', main: 's', s: 34, i: 4, f: 1, work: true, likes: { garden: 4, learn: 4 }, desc: 'Every friar\'s cell has its own fresco by Fra Angelico. One double cell is kept for Cosimo, to repent in comfort.' },
  { id: 'putto', name: 'Putto with Dolphin', size: 1, tag: 'fountain', main: 's', s: 34, f: 1, work: true, likes: { garden: 4, palace: 4, piazza: 4, home: 1 }, desc: 'Verrocchio\'s winged boy squeezes a dolphin until it spouts.' },
  { id: 'primavera', name: 'Garden of Primavera', size: 1, tag: 'garden', main: 's', s: 48, work: true, likes: { garden: 4, palace: 6, fountain: 5 }, desc: 'Botticelli\'s orange grove, with Venus in it. Scholars will spend five centuries explaining it to each other.' },
  { id: 'leonardo', name: 'Leonardo\'s Workshop', size: 1, tag: 'art', main: 's', s: 40, i: 14, work: true, likes: { art: 5, learn: 5 }, desc: 'Nine projects started, none finished, one of them possibly able to fly.' },
  { id: 'gigante', name: 'Michelangelo\'s David', size: 1, tag: 'statue', main: 's', s: 110, f: 2, work: true, likes: { palace: 15, piazza: 8 }, desc: 'Carved from a block two other sculptors had already spoiled. Seventeen feet of nerve, glaring towards Rome.' },
];

export const BUILDINGS = {};
for (const b of [...B, ...FIXED]) {
  for (const k in STAT) b[k] ??= 0;
  b.likes ??= {}; b.it ??= '';
  BUILDINGS[b.id] = b;
}
export const MENU = B;
export const cityWide = tag => tag === 'river' ? 1 : LIKE_CAP;

// ── Inventions: five ladders of six, with a few rungs that lean on another ladder ──
export const BRANCHES = [
  { id: 'M', name: 'Trade', color: '#a8781a' },
  { id: 'T', name: 'Land', color: '#5c7a34' },
  { id: 'F', name: 'Faith', color: '#3f6390' },
  { id: 'L', name: 'Letters', color: '#7c3f6b' },
  { id: 'E', name: 'Engines', color: '#6b5a48' },
];
export const TIER_COST = [0, 5, 14, 32, 70, 130, 210];
export const TIER_CH = [0, 1, 1, 2, 2, 3, 4];

const T = [
  { id: 'partita', br: 'M', t: 1, name: 'Double Entry', mod: { bank: { g: 2 } }, fx: 'Every bank earns 2 more', desc: 'Every debt written twice, so that it hurts twice.' },
  { id: 'tinta', br: 'M', t: 2, name: 'Dyers\' Secrets', unlock: ['tintoria'], desc: 'Crimson comes from crushed insects. Nobody tells the cardinals.' },
  { id: 'cambiali', br: 'M', t: 3, name: 'Letters of Credit', unlock: ['fondaco'], desc: 'Carry a slip of paper over the Alps instead of a chest. Bandits are inconsolable.' },
  { id: 'seta', br: 'M', t: 4, name: 'Guild of Silk', req: ['tinta'], unlock: ['setificio'], desc: 'The Arte della Seta also pays for foundlings. Silk has a conscience.' },
  { id: 'allume', br: 'M', t: 5, name: 'Papal Alum', mod: { cloth: { g: 6 }, dye: { g: 6 } }, fx: 'Every cloth workshop and dyer earns 6 more', desc: 'No alum, no lasting dye. The Pope owns the mine at Tolfa. You run it.' },
  { id: 'papa', br: 'M', t: 6, name: 'God\'s Bankers', mod: { bank: { g: 15 }, trade: { g: 10 } }, fx: 'Banks earn 15 more, warehouses 10 more', desc: 'All Christendom\'s tithes cross your green table.' },

  { id: 'mezzadria', br: 'T', t: 1, name: 'Sharecropping', unlock: ['giardino'], mod: { farm: { b: 2 } }, fx: 'Every farm grows 2 more bread', desc: 'Half to the farmer, half to the landlord, complaints to God.' },
  { id: 'torri', br: 'T', t: 2, name: 'Tower Houses', unlock: ['casaTorre'], desc: 'More Florentines per square yard than is strictly wise.' },
  { id: 'granai', br: 'T', t: 3, name: 'Public Granaries', unlock: ['granaio'], desc: 'Orsanmichele is a grain store with a church downstairs.' },
  { id: 'vino', br: 'T', t: 4, name: 'Chianti Hills', unlock: ['vigna'], desc: 'Wine for the ill, the poor, and the rest of us.' },
  { id: 'palazzi', br: 'T', t: 5, name: 'The Private Palace', req: ['ordini0'], unlock: ['palazzo'], desc: 'A hundred palaces go up in a century. Each owner says his is modest.' },
  { id: 'ville', br: 'T', t: 6, name: 'Villa Gardens', mod: { garden: { s: 3 }, palace: { s: 8 } }, fx: 'Greenery gains 3 splendour, palaces 8', desc: 'Nature, corrected.' },

  { id: 'frati', br: 'F', t: 1, name: 'Begging Friars', unlock: ['convento'], desc: 'They own nothing, and it is all over the city.' },
  { id: 'parrocchie', br: 'F', t: 2, name: 'Parish Pride', unlock: ['chiesa'], desc: 'Each quarter wants a finer church than the next. Encourage this.' },
  { id: 'innocenti', br: 'F', t: 3, name: 'The Innocents', unlock: ['ospedale'], desc: 'Brunelleschi designs an orphanage and, in passing, a new style of architecture.' },
  { id: 'concilio', br: 'F', t: 4, name: 'Learned Greeks', req: ['umanesimo'], mod: { church: { s: 3 }, learn: { i: 1 } }, fx: 'Churches gain 3 splendour, places of learning 1 ingegno', desc: 'The Byzantines bring Plato, and extraordinary hats.' },
  { id: 'carnevale', br: 'F', t: 5, name: 'Carnival Songs', deed: 0.5, fx: 'Deeds cost half as much', desc: 'Technically devotional. Do not listen closely to the verses.' },
  { id: 'indulgenze', br: 'F', t: 6, name: 'Friends in Rome', mod: { church: { s: 8, f: 0.5 } }, fx: 'Churches gain 8 splendour and win more favour', desc: 'A cardinal in the family is worth ten on the wall.' },

  { id: 'botteghe', br: 'L', t: 1, name: 'Master & Pupil', unlock: ['bottega'], desc: 'Apprentices grind pigment for years, and learn by stealing.' },
  { id: 'umanesimo', br: 'L', t: 2, name: 'Humanism', unlock: ['biblioteca'], desc: 'Old books found in damp monasteries turn out to be the future.' },
  { id: 'prospettiva', br: 'L', t: 3, name: 'Perspective', unlock: ['statua'], mod: { piazza: { s: 2 } }, fx: 'Piazzas gain 2 splendour', desc: 'Uccello stays up all night with it. "What a sweet thing perspective is," he tells his wife, who has gone to bed.' },
  { id: 'platone', br: 'L', t: 4, name: 'Plato Reborn', unlock: ['accademia'], desc: 'Ficino translates the lot, and plays the lyre at people.' },
  { id: 'stampa', br: 'L', t: 5, name: 'Movable Type', unlock: ['stamperia'], desc: 'Gentlemen insist printed books are vulgar, and then buy them.' },
  { id: 'maniera', br: 'L', t: 6, name: 'The High Manner', work: 0.5, fx: 'Every masterpiece gains 50% splendour', desc: 'For about twenty years, three people make everyone else look like they weren\'t trying.' },

  { id: 'ordini0', br: 'E', t: 1, name: 'Good Mortar', crew: 1, fx: 'One more crew of masons, every turn', desc: 'Lime, sand, patience, and a cousin who needs work.' },
  { id: 'argano', br: 'E', t: 2, name: 'The Ox Hoist', dome: 0.25, fx: 'Work on the Dome costs 25% less', desc: 'It has a reverse gear, so the ox need never turn round. The ox is indifferent.' },
  { id: 'acqua', br: 'E', t: 3, name: 'Conduits', unlock: ['fontana'], desc: 'Water that arrives without a bucket.' },
  { id: 'mulini', br: 'E', t: 4, name: 'Fulling Mills', unlock: ['gualchiera'], desc: 'Hammers that never ask for Sunday off.' },
  { id: 'ordini', br: 'E', t: 5, name: 'The Ancient Orders', req: ['prospettiva'], unlock: ['loggia'], desc: 'Brunelleschi and Donatello measured every ruin in Rome. Locals assumed they were digging for treasure.' },
  { id: 'macchine', br: 'E', t: 6, name: 'The Notebooks', all: 0.15, fx: 'All florins, splendour and ingegno +15%', desc: 'Written backwards. Half is genius, half is shopping.' },
];
export const TECHS = {};
for (const t of T) {
  t.req ??= []; t.unlock ??= []; t.mod ??= {};
  const prev = T.find(o => o.br === t.br && o.t === t.t - 1);
  if (prev) t.req = [prev.id, ...t.req.filter(r => r !== prev.id)];
  t.price = TIER_COST[t.t]; t.ch = TIER_CH[t.t];
  TECHS[t.id] = t;
}
export const TECH_LIST = T;

// ── Artists ── `build` places a new building; otherwise the work adorns the city directly
export const ARTISTS = [
  { id: 'masaccio', ch: 2, name: 'Masaccio', cost: 130, turns: 2, build: 'brancacci', title: 'The Brancacci Chapel', nick: '"Big Ugly Tom". Doesn\'t notice what he wears, or owes, or eats.' },
  { id: 'ghiberti', ch: 2, name: 'Lorenzo Ghiberti', cost: 280, turns: 4, s: 30, title: 'The Gates of Paradise', nick: 'Has worked on one pair of doors for twenty years. Would like to do another.' },
  { id: 'donatello', ch: 3, name: 'Donatello', cost: 520, turns: 3, build: 'davidBronzo', title: 'David, in bronze', nick: 'Keeps his money in a basket on a rope. Friends help themselves.' },
  { id: 'lippi', ch: 3, name: 'Fra Filippo Lippi', cost: 420, turns: 2, s: 26, title: 'Madonna and Child', nick: 'A friar, in the loosest sense. Keep an eye on the windows.' },
  { id: 'angelico', ch: 3, name: 'Fra Angelico', cost: 700, turns: 3, build: 'sanmarco', title: 'The Frescoes of San Marco', nick: 'Prays before he picks up a brush. Never retouches: that is how God wanted it.' },
  { id: 'verrocchio', ch: 4, name: 'Andrea del Verrocchio', cost: 1100, turns: 2, build: 'putto', title: 'Putto with Dolphin', nick: 'His name means "true eye". His pupils mean trouble.' },
  { id: 'botticelli', ch: 4, name: 'Sandro Botticelli', cost: 1700, turns: 3, build: 'primavera', title: 'Primavera', nick: '"Little Barrel". Loves a practical joke, dreads the thought of marriage.' },
  { id: 'leonardo', ch: 4, name: 'Leonardo da Vinci', cost: 2100, turns: 4, build: 'leonardo', title: 'The Workshop of Wonders', nick: 'Buys caged birds in the market to set them free. Delivers late.' },
  { id: 'raffaello', ch: 5, name: 'Raphael', cost: 2400, turns: 2, s: 80, title: 'Madonna of the Goldfinch', nick: 'Charming, punctual, brilliant. The others can\'t stand it.' },
  { id: 'michelangelo', ch: 5, name: 'Michelangelo', cost: 2800, turns: 3, build: 'gigante', title: 'David, "The Giant"', nick: 'Sleeps in his boots. When he takes them off, some of him comes too.' },
];
export const ARTIST = Object.fromEntries(ARTISTS.map(a => [a.id, a]));

// ── Deeds: one per turn ── costs scale with the chapter
// crews of masons per turn, by chapter: each raises one building. Cypresses and piazzas need none.
export const CREWS = [0, 3, 4, 4, 5, 5];
export const DEED_SCALE = [0, 1, 3, 7, 15, 24];
export const DEEDS = [
  { id: 'calcio', name: 'Stage a calcio match', cost: 14, f: 7, desc: 'Fifty-four men, one ball, no rules worth mentioning. The crowd goes home happy and slightly injured.' },
  { id: 'salon', name: 'Host a dinner of scholars', cost: 12, idea: 6, desc: 'Feed them and they talk. Give them wine and they invent things.' },
  { id: 'prestito', name: 'Lend to a king', cost: 30, loan: true, desc: 'Three turns in four he pays you back double, two turns later. Otherwise he is at war, and terribly sorry.' },
  { id: 'borse', name: 'Stuff the ballot bags', cost: 22, ch: 2, f: 4, rival: true, desc: 'Officials are drawn by lot from leather bags. You merely advise on whose names go in. Also closes one rival tower.' },
];

// ── City patterns ── discovered by building them. Checked against the city whenever something is placed.
// near(b, tag) = neighbours of building b with that tag
export const PATTERNS = [
  { id: 'piazzaviva', name: 'Piazza Viva', hint: 'A piazza with a church, a market and a home all in reach.', on: 'piazza', test: (n) => n.church && n.market && n.home },
  { id: 'vicinato', name: 'Il Vicinato', hint: 'A home with four other homes in reach.', on: 'home', test: n => n.home >= 4 },
  { id: 'panni', name: 'Street of Cloth', hint: 'A cloth workshop on the river with two more in reach.', on: 'cloth', test: n => n.river && n.cloth >= 2 },
  { id: 'sacro', name: 'Holy Ground', hint: 'A church ringed by four pieces of greenery.', on: 'church', test: n => n.garden >= 4 },
  { id: 'penance', name: 'The Banker\'s Penance', hint: 'A church with two banks watching it.', on: 'church', test: n => n.bank >= 2 },
  { id: 'granducato', name: 'The Bread Basket', hint: 'A farm with three more farms in reach.', on: 'farm', test: n => n.farm >= 3 },
  { id: 'studiolo', name: 'The Studiolo', hint: 'A school or library with two others and some greenery.', on: 'learn', test: n => n.learn >= 2 && n.garden },
  { id: 'arti', name: 'Street of Masters', hint: 'A bottega with two more in reach.', on: 'art', test: n => n.art >= 2 },
  { id: 'lungarno', name: 'Lungarno', hint: 'Three homes and a fountain or piazza beside a riverside home.', on: 'home', test: n => n.river && n.home >= 3 && (n.fountain || n.piazza) },
  { id: 'hortus', name: 'Hortus Conclusus', hint: 'A fountain with four pieces of greenery around it.', on: 'fountain', test: n => n.garden >= 4 },
  { id: 'ideale', name: 'The Ideal City', hint: 'A palace with a piazza, a statue, a fountain and greenery.', on: 'palace', test: n => n.piazza && n.statue && n.fountain && n.garden },
  { id: 'giganti', name: 'Gallery of Heroes', hint: 'A loggia or piazza with three statues in reach.', on: 'piazza', test: n => n.statue >= 3 },
];

// ── The Dome ── five stages, one per turn, once an architect is chosen
export const DOME = [
  null,
  { name: 'The first ring', cost: 90, s: 8 },
  { name: 'The second ring', cost: 190, s: 12 },
  { name: 'The Dome closes', cost: 450, s: 22 },
  { name: 'The marble lantern', cost: 900, s: 26 },
  { name: 'The golden ball', cost: 1700, s: 32 },
];

// ── Chapters ──
export const CHAPTERS = [
  null,
  { n: 1, title: 'The Money-Changer', lead: 'giovanni', years: [1397, 1399, 1400, 1401, 1402, 1403, 1404, 1405, 1406, 1407, 1408], rival: 'The Albizzi', tower: 'torreAlbizzi', press: 3, grant: 0,
    intro: ['Florence, 1397. A city of wool, bankers and grudges, and a cathedral with an enormous hole in the roof.', 'You are <b>Giovanni di Bicci de\' Medici</b>. Not a prince. Not even especially rich. You have come home from Rome to open a bank.'],
    goals: [{ kind: 'has', type: 'banco', n: 1, text: 'Open the Medici Bank' }, { kind: 'income', n: 40, text: 'Earn 40 florins a turn' }, { kind: 'splendour', n: 120, text: 'Reach 120 splendour' }],
    outro: 'Giovanni\'s last advice to his sons: do not go up to the Palazzo unless you are sent for, and keep out of the public eye. They will manage one of the two.' },
  { n: 2, title: 'The Egg and the Exile', lead: 'cosimo', years: [1420, 1421, 1423, 1425, 1426, 1427, 1428, 1429, 1430, 1432, 1433, 1434], rival: 'The Albizzi', tower: 'torreAlbizzi', press: 5, grant: 140,
    intro: ['1420. The cathedral has waited fifty years for a dome nobody knows how to build.', 'You are <b>Cosimo</b>, Giovanni\'s son. You read Greek, say little, and own a great many debts. <b>Rinaldo degli Albizzi</b> has noticed.'],
    goals: [{ kind: 'dome', n: 2, text: 'Raise two rings of the Dome' }, { kind: 'favour', n: 55, text: 'End with 55 favour' }, { kind: 'income', n: 380, text: 'Earn 380 florins a turn' }],
    outro: 'Exiled in 1433, Cosimo is begged to come home within the year. Rinaldo degli Albizzi leaves by the other gate and never sees Florence again.' },
  { n: 3, title: 'Father of His Country', lead: 'contessina', years: [1435, 1436, 1438, 1439, 1442, 1444, 1447, 1450, 1454, 1457, 1461, 1464], rival: 'Luca Pitti\'s party', tower: 'torrePitti', press: 8, grant: 500,
    intro: ['1435. Cosimo rules Florence from his study, and denies it when asked.', 'You are <b>Contessina de\' Bardi</b>, his wife. He handles popes. You handle everything else, including Cosimo.'],
    goals: [{ kind: 'dome', n: 4, text: 'Crown the Dome with its lantern' }, { kind: 'works', n: 2, text: 'Own 2 masterpieces' }, { kind: 'splendour', n: 1250, text: 'Reach 1,250 splendour' }],
    outro: 'On Cosimo\'s tomb the city carves two words: PATER PATRIAE. He had asked for something plain.' },
  { n: 4, title: 'Il Magnifico', lead: 'lorenzo', years: [1469, 1471, 1474, 1475, 1477, 1478, 1479, 1480, 1482, 1487, 1490, 1492], rival: 'The Pazzi', tower: 'torrePazzi', press: 12, grant: 1400,
    intro: ['1469. Two days after your father\'s death, the city\'s leading men come to the house and ask you to take charge.', 'You are <b>Lorenzo</b>. Twenty years old: poet, jouster, terrible banker. The <b>Pazzi</b> think you are finished before you begin.'],
    goals: [{ kind: 'favour', n: 60, text: 'End with 60 favour' }, { kind: 'works', n: 4, text: 'Own 4 masterpieces' }, { kind: 'splendour', n: 3000, text: 'Reach 3,000 splendour' }],
    outro: 'Lorenzo dies at forty-three. The bank is nearly broke, two lions in the city menagerie have killed each other, and lightning has struck the Dome. Florence takes the hint.' },
  { n: 5, title: 'The Friar and the Giant', lead: 'lucrezia', years: [1494, 1496, 1497, 1498, 1501, 1503, 1504, 1505, 1506, 1510, 1512, 1513], rival: 'The Weepers', tower: 'rogo', press: 15, grant: 3000,
    intro: ['1494. Your brother Piero has lost Florence in an afternoon. The Medici are banished, and a friar runs the city.', 'You are <b>Lucrezia Salviati</b>, Lorenzo\'s eldest daughter. You married into another name, so nobody thought to banish you. Their mistake.'],
    goals: [{ kind: 'has', type: 'gigante', n: 1, text: 'Raise Michelangelo\'s David' }, { kind: 'favour', n: 65, text: 'End with 65 favour' }, { kind: 'splendour', n: 4500, text: 'Reach 4,500 splendour' }],
    outro: 'March 1513. In Rome the cannon go off. Your little brother Giovanni is Pope Leo X, and Florence is lit with bonfires of the friendly kind.' },
];
BUILDINGS.torrePitti = { ...BUILDINGS.torreAlbizzi, id: 'torrePitti', name: 'Pitti\'s Men', desc: 'Luca Pitti is building a palace to out-swagger yours. His friends are moving in. Everything within two tiles loses 2.' };

export const CHURCHES = ['San Lorenzo', 'Santo Spirito', 'Santa Trinita', 'Ognissanti', 'Santa Maria Novella', 'San Miniato', 'Santa Croce', 'San Frediano', 'Sant\'Ambrogio', 'Santa Felicita', 'San Niccolò', 'Santissima Annunziata'];
export const PALACES = ['Palazzo Medici', 'Palazzo Rucellai', 'Palazzo Strozzi', 'Palazzo Tornabuoni', 'Palazzo Gondi', 'Palazzo Antinori', 'Palazzo Capponi', 'Palazzo Davanzati'];
