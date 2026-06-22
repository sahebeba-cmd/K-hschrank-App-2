// data.jsx — Mock data for groups, members, inventory, recipes, etc.

const GROUPS = {
  family: {
    id: 'family',
    name: 'Familie Berger',
    type: 'Familie',
    emoji: '🏡',
    members: [
      { id: 'su', name: 'Susanne', short: 'S', role: 'Mama', color: 'oklch(0.6 0.15 25)' },
      { id: 'tm', name: 'Tim', short: 'T', role: 'Sohn · 12', color: 'oklch(0.6 0.14 220)' },
      { id: 'le', name: 'Lena', short: 'L', role: 'Tochter · 14', color: 'oklch(0.62 0.16 320)' },
      { id: 'mk', name: 'Markus', short: 'M', role: 'Papa', color: 'oklch(0.55 0.14 145)' },
    ],
  },
  wg: {
    id: 'wg',
    name: 'WG Reichenberger 27',
    type: 'WG',
    emoji: '🍻',
    members: [
      { id: 'ja', name: 'Jana', short: 'J', role: 'Mitbewohnerin', color: 'oklch(0.6 0.15 25)' },
      { id: 'ka', name: 'Karim', short: 'K', role: 'Mitbewohner', color: 'oklch(0.55 0.16 60)' },
      { id: 'so', name: 'Sophia', short: 'So', role: 'Mitbewohnerin', color: 'oklch(0.6 0.14 320)' },
      { id: 'ni', name: 'Niko', short: 'N', role: 'Mitbewohner', color: 'oklch(0.55 0.14 220)' },
      { id: 'fi', name: 'Finn', short: 'F', role: 'Mitbewohner', color: 'oklch(0.55 0.14 145)' },
    ],
  },
  office: {
    id: 'office',
    name: 'Studio Nordbau',
    type: 'Büro',
    emoji: '🏢',
    members: [
      { id: 'an', name: 'Annika', short: 'A', role: 'Designerin', color: 'oklch(0.6 0.15 25)' },
      { id: 'ph', name: 'Philip', short: 'P', role: 'Architekt', color: 'oklch(0.55 0.14 220)' },
      { id: 'mi', name: 'Mira', short: 'Mi', role: 'PMO', color: 'oklch(0.55 0.14 145)' },
      { id: 'ra', name: 'Raj', short: 'R', role: 'Engineer', color: 'oklch(0.6 0.15 60)' },
    ],
  },
};

// Inventory in fridge metaphor (3 zones)
const INVENTORY = {
  family: {
    fridge: [
      { id: 'milk', name: 'Vollmilch', qty: '1 von 2', emoji: '🥛', days: 1, addedBy: 'su' },
      { id: 'cheese', name: 'Gouda', qty: '180g', emoji: '🧀', days: 6, addedBy: 'mk' },
      { id: 'yog', name: 'Naturjoghurt', qty: '4×500g', emoji: '🍶', days: 9, addedBy: 'su' },
      { id: 'butter', name: 'Butter', qty: '½ Stück', emoji: '🧈', days: 14, addedBy: 'su' },
      { id: 'eggs', name: 'Eier', qty: '6 Stück', emoji: '🥚', days: 11, addedBy: 'le' },
      { id: 'spinach', name: 'Spinat', qty: '1 Beutel', emoji: '🥬', days: 2, addedBy: 'su' },
      { id: 'tomato', name: 'Tomaten', qty: '4 Stück', emoji: '🍅', days: 4, addedBy: 'mk' },
      { id: 'lemon', name: 'Zitrone', qty: '1 Stück', emoji: '🍋', days: 10, addedBy: 'su' },
    ],
    pantry: [
      { id: 'banana', name: 'Bananen', qty: '4 reif', emoji: '🍌', days: 1, addedBy: 'le', overripe: true },
      { id: 'apple', name: 'Äpfel', qty: '6 Stück', emoji: '🍎', days: 7, addedBy: 'tm' },
      { id: 'bread', name: 'Vollkornbrot', qty: '½ Laib', emoji: '🍞', days: 3, addedBy: 'su' },
      { id: 'pasta', name: 'Pasta', qty: '500g', emoji: '🍝', days: 200, addedBy: 'mk' },
      { id: 'rice', name: 'Basmati', qty: '1 kg', emoji: '🍚', days: 300, addedBy: 'mk' },
      { id: 'oats', name: 'Haferflocken', qty: '300g', emoji: '🥣', days: 90, addedBy: 'su' },
      { id: 'honey', name: 'Honig', qty: '1 Glas', emoji: '🍯', days: 400, addedBy: 'su' },
      { id: 'walnut', name: 'Walnüsse', qty: '200g', emoji: '🌰', days: 60, addedBy: 'le' },
    ],
    freezer: [
      { id: 'peas', name: 'Erbsen TK', qty: '400g', emoji: '🫛', days: 180, addedBy: 'su' },
      { id: 'salmon', name: 'Lachs', qty: '2 Filets', emoji: '🐟', days: 90, addedBy: 'mk' },
      { id: 'berries', name: 'Beerenmix', qty: '500g', emoji: '🫐', days: 200, addedBy: 'su' },
      { id: 'pizza', name: 'Pizza Tonno', qty: '1 Stück', emoji: '🍕', days: 60, addedBy: 'tm' },
    ],
  },
};

// Shopping list items - some checked (already bought)
const SHOPPING = [
  { id: 's1', name: 'Vollmilch', qty: '2 L', cat: 'Kühlung', addedBy: 'le', done: false, urgent: true, price: 1.99 },
  { id: 's2', name: 'Müsli (Schoko)', qty: '1 Packung', cat: 'Frühstück', addedBy: 'tm', done: false, urgent: true, price: 3.49 },
  { id: 's3', name: 'Bananen', qty: '6 Stück', cat: 'Obst & Gemüse', addedBy: 'le', done: false, urgent: false, price: 1.80 },
  { id: 's4', name: 'Spülschwämme', qty: '3er Pack', cat: 'Haushalt', addedBy: 'mk', done: false, urgent: false, price: 2.29 },
  { id: 's5', name: 'Olivenöl', qty: '500 ml', cat: 'Vorrat', addedBy: 'su', done: true, urgent: false, price: 8.99 },
  { id: 's6', name: 'Tomatenmark', qty: '2 Tuben', cat: 'Vorrat', addedBy: 'su', done: true, urgent: false, price: 1.40 },
  { id: 's7', name: 'Hähnchenbrust', qty: '500 g', cat: 'Fleisch', addedBy: 'mk', done: false, urgent: false, price: 7.49 },
  { id: 's8', name: 'Basilikum frisch', qty: '1 Topf', cat: 'Obst & Gemüse', addedBy: 'su', done: false, urgent: false, price: 1.99 },
];

const RECIPES = [
  {
    id: 'banana-bread',
    title: 'Bananenbrot mit Walnüssen',
    by: 'Vorschlag · 4 Bananen verwenden',
    time: '55 min',
    cal: 312,
    diff: 'Einfach',
    badge: 'Reste verwerten',
    have: 7,
    need: 1,
    tags: ['Vegetarisch', 'Backen', 'Kinderfreundlich'],
    image: 'banana-bread',
    color: 'oklch(0.92 0.06 80)',
    macros: { c: 48, p: 6, f: 11 },
    ingredients: [
      { name: 'Reife Bananen', qty: '4 Stück', have: true },
      { name: 'Eier', qty: '2', have: true },
      { name: 'Haferflocken', qty: '150g', have: true },
      { name: 'Vollkornmehl', qty: '200g', have: false },
      { name: 'Walnüsse', qty: '80g', have: true },
      { name: 'Honig', qty: '3 EL', have: true },
      { name: 'Butter', qty: '80g', have: true },
      { name: 'Backpulver', qty: '1 TL', have: true },
    ],
    steps: [
      { t: 'Vorbereiten', d: 'Backofen auf 175°C vorheizen. Eine Kastenform mit Backpapier auslegen.', dur: 5 },
      { t: 'Bananen pürieren', d: 'Die 4 reifen Bananen mit der Gabel zerdrücken bis nur noch kleine Stücke übrig sind.', dur: 5 },
      { t: 'Zutaten mischen', d: 'Eier, Honig und geschmolzene Butter unter die Bananen rühren. Mehl, Haferflocken und Backpulver dazu.', dur: 8 },
      { t: 'Walnüsse einarbeiten', d: 'Walnüsse grob hacken und unter den Teig heben.', dur: 4 },
      { t: 'Backen', d: 'Teig in die Form füllen und 45 Minuten backen. Stäbchenprobe machen.', dur: 45 },
      { t: 'Fertig!', d: 'Auskühlen lassen und genießen. Hält sich 4 Tage frisch.', dur: 0 },
    ],
  },
  {
    id: 'spinach-pasta',
    title: 'Spinat-Tomaten-Pasta',
    by: 'Wochenhit · in 20 min',
    time: '20 min',
    cal: 482,
    diff: 'Einfach',
    badge: 'Schnell',
    have: 6,
    need: 0,
    tags: ['Vegetarisch', 'Schnell'],
    image: 'pasta',
    color: 'oklch(0.92 0.06 145)',
    macros: { c: 62, p: 16, f: 14 },
  },
  {
    id: 'salmon-bowl',
    title: 'Lachs-Bowl mit Erbsen',
    by: 'Markus · Lieblingsrezept',
    time: '30 min',
    cal: 560,
    diff: 'Mittel',
    badge: 'Eiweißreich',
    have: 5,
    need: 2,
    tags: ['Omega 3', 'Bowl', 'Glutenfrei'],
    image: 'bowl',
    color: 'oklch(0.92 0.06 30)',
    macros: { c: 38, p: 36, f: 22 },
  },
  {
    id: 'yog-berries',
    title: 'Joghurt-Beeren-Parfait',
    by: 'Frühstück · 5 min',
    time: '5 min',
    cal: 245,
    diff: 'Einfach',
    badge: 'Snack',
    have: 4,
    need: 0,
    tags: ['Frühstück', 'No-Cook'],
    image: 'yog',
    color: 'oklch(0.92 0.06 320)',
    macros: { c: 32, p: 12, f: 6 },
  },
  {
    id: 'omelette',
    title: 'Spinat-Käse-Omelette',
    by: 'Reste verwerten',
    time: '12 min',
    cal: 340,
    diff: 'Einfach',
    badge: 'Reste',
    have: 5,
    need: 0,
    tags: ['Vegetarisch', 'Eiweiß'],
    image: 'omel',
    color: 'oklch(0.94 0.05 70)',
    macros: { c: 4, p: 24, f: 22 },
  },
];

const TASKS = [
  { id: 't1', title: 'Einkauf REWE', assignee: 'mk', when: 'Heute · 18 Uhr', done: false, icon: 'cart' },
  { id: 't2', title: 'Bananenbrot backen', assignee: 'le', when: 'Heute Nachmittag', done: false, icon: 'chef' },
  { id: 't3', title: 'Kühlschrank ausmisten', assignee: 'tm', when: 'Sonntag', done: false, icon: 'fridge' },
  { id: 't4', title: 'Pasta kochen', assignee: 'le', when: 'Gestern', done: true, icon: 'chef' },
  { id: 't5', title: 'Müll rausbringen', assignee: 'tm', when: 'Heute Abend', done: false, icon: 'trash' },
];

const ACTIVITY = [
  { who: 'le', verb: 'hat Bananen auf die Liste gesetzt', when: 'vor 12 Min.', emoji: '🍌' },
  { who: 'tm', verb: 'hat Müsli ergänzt', when: 'vor 18 Min.', emoji: '🥣' },
  { who: 'mk', verb: 'hat Olivenöl gekauft ✓', when: 'vor 1 Std.', emoji: '🛒' },
  { who: 'su', verb: 'hat Spinat-Pasta gekocht', when: 'gestern', emoji: '🍝' },
  { who: 'le', verb: 'hat das Bananenbrot-Rezept gespeichert', when: 'gestern', emoji: '⭐' },
  { who: 'mk', verb: 'hat 24,80 € fürs Wochenende ausgelegt', when: 'vor 2 Tagen', emoji: '💶' },
  { who: 'su', verb: 'hat den Wochenplan geteilt', when: 'vor 3 Tagen', emoji: '📅' },
];

const COSTS = [
  { id: 'c1', who: 'mk', label: 'Wochenendeinkauf REWE', amount: 67.40, when: 'Sa, 17. Mai', split: 4 },
  { id: 'c2', who: 'su', label: 'Bio-Markt', amount: 23.10, when: 'Fr, 16. Mai', split: 4 },
  { id: 'c3', who: 'le', label: 'Bäcker um die Ecke', amount: 8.20, when: 'Do, 15. Mai', split: 4 },
  { id: 'c4', who: 'tm', label: 'Eis vom Spätkauf', amount: 6.50, when: 'Mi, 14. Mai', split: 4 },
];

// Personal nutrition for Susanne
const NUTRITION = {
  goal: { cal: 1850, c: 220, p: 95, f: 65 },
  today: { cal: 1180, c: 142, p: 58, f: 41 },
  week: [
    { d: 'Mo', cal: 1820, goal: 1850 },
    { d: 'Di', cal: 1940, goal: 1850 },
    { d: 'Mi', cal: 1610, goal: 1850 },
    { d: 'Do', cal: 1750, goal: 1850 },
    { d: 'Fr', cal: 2100, goal: 1850 },
    { d: 'Sa', cal: 1880, goal: 1850 },
    { d: 'So', cal: 1180, goal: 1850 },
  ],
  meals: [
    { name: 'Frühstück', items: 'Joghurt + Beeren', cal: 245, time: '7:30' },
    { name: 'Snack', items: 'Apfel + Walnüsse', cal: 210, time: '10:15' },
    { name: 'Mittag', items: 'Spinat-Tomaten-Pasta', cal: 482, time: '12:45' },
    { name: 'Snack', items: 'Banane', cal: 95, time: '15:30' },
    { name: 'Abend', items: 'Geplant: Bananenbrot', cal: 312, time: '19:00', planned: true },
  ],
};

Object.assign(window, { GROUPS, INVENTORY, SHOPPING, RECIPES, TASKS, ACTIVITY, COSTS, NUTRITION });
