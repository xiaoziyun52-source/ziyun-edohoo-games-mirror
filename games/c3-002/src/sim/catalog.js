// Every tunable number of the town lives here. The UI reads the same table, so a cost or an hour
// that the player sees is always the number the sim uses.

// ---- Time ------------------------------------------------------------------------------------
export const TICK = 0.05; // real seconds per tick at 1x
export const MIN_PER_TICK = 0.25; // game minutes per tick: one game hour is 12 real seconds at 1x
export const DAY = 1440;
export const SPEEDS = [0, 1, 2, 4];

// ---- Grid ------------------------------------------------------------------------------------
// The world is an N x N isometric grid. Only the tiles inside the portrait frame are playable.
// u = x - y runs left to right on screen, v = x + y runs top to bottom.
export const N = 96;
export const FRAME = { uMin: -14, uMax: 14, vMin: 46, vMax: 144 };

export const T = { DEEP: 0, SEA: 1, RIVER: 2, SAND: 3, GRASS: 4, FOREST: 5 };
export const WATER = new Set([T.DEEP, T.SEA, T.RIVER]);

// road layer values
export const R = { NONE: 0, ROAD: 1, RAIL: 2, DECK: 3, RUNWAY: 4 };

// ---- Movement (tiles per tick) ---------------------------------------------------------------
export const SPEED = { walk: 0.08, car: 0.28, bus: 0.24, truck: 0.22, train: 0.3, boat: 0.1, ferry: 0.12 };

// ---- Traffic ---------------------------------------------------------------------------------
// A junction is a road tile with three or four road neighbours. Vehicles slow down on it, and a
// vehicle about to enter one waits while cross traffic drives through it, or while its way out is
// queued. Every hour the town measures how many vehicles each road tile held on average (`load`).
// Drivers plan around busy tiles: a tile costs `1 + perLoad * (load - free)` tiles of driving, up to `maxCost`. Buses keep their loop.
// An avenue is an upgraded road tile: two lanes each way, so a vehicle passes a slow one and the
// tile counts half its traffic. Vehicles go faster on it, and through traffic on an avenue does not
// stop for cars from side streets. It costs more upkeep.
export const AVENUE = { speed: 1.3, junctionSlow: 0.85, upkeep: 0.2, lanes: 2 };
// Busy roads are noisy: each resident of a home loses `per` mood for each unit of load over TRAFFIC.free on the
// road tiles beside it (an avenue counts lanes x speed), up to `max`.
export const NOISE = { per: 5, max: 10 };
export const TRAFFIC = {
  junctionSlow: 0.6, // speed factor on a junction tile
  yieldMax: 10, // ticks a vehicle waits at a junction before it goes
  free: 0.35, // average vehicles on a tile before it counts as busy
  perLoad: 4,
  maxCost: 8,
  keep: 0.5, // how much of the last hours the measure keeps
  jammed: 1.2, // load at which the road shows red (it shows amber from `free`)
  lateTruck: 15, // minutes held in traffic on one trip before a truck counts as stuck
  lateTrip: 10, // minutes a commuter's car or bus waited in traffic before it costs mood
  jamMood: -4,
};

// ---- Goods -----------------------------------------------------------------------------------
export const GOODS = ['crops', 'fish', 'wood', 'wares'];
export const EXPORT_PRICE = { crops: 1.5, fish: 2.5, wood: 1.2, wares: 7 };
// The train brings wood when the makers need more than the mills can give. The town pays this a unit.
export const IMPORT_PRICE = { wood: 2.4 };
export const STATION_FLEET = 2; // trucks that take imports from the station at once
export const TRAIN_LOAD = 40; // units of goods one train carries out
export const YARD_CAP = 120; // units the station yard holds
export const TRUCK_LOAD = 10;
export const OUT_HOLD = 6; // truck loads a producer's yard holds, per truck of its fleet; then the work stops
export const SHOP_CAP = 40; // stock a shop can hold per good (a building's `shelf` overrides it)

// ---- Timetables and transit ------------------------------------------------------------------
// Departure hours of each terminal. A vehicle starts when the clock passes one of these hours.
export const TIMETABLE = { station: [6, 9, 12, 15, 18, 21], ferry: [8, 11, 14, 17, 20], airstrip: [9, 13, 17] };
export const BUS = {
  cap: 16, // riders per bus
  fare: 1,
  spacing: 45, // route tiles per bus: a long loop gets more buses, up to `max`
  max: 5,
  patience: 20, // minutes a rider waits beyond the expected headway
};
export const TOURISTS = { perTrain: 14, perAttraction: 0.55 };

// ---- Day and weather -------------------------------------------------------------------------
export const NIGHT = { from: 22, to: 5.5 }; // residents sleep at home between these hours
export const WEATHER = [['sun', 0.55], ['cloud', 0.27], ['rain', 0.15], ['storm', 0.03]];

// ---- Town money ------------------------------------------------------------------------------
export const RANK_BONUS = 500; // times the new rank
export const ROAD_UPKEEP = 0.05; // per road tile per day
// A lumber mill counts forest tiles within `r`. Below `min` it cannot be built and stops.
// At `full` it works at the full rate.
export const MILL_FOREST = { r: 3, min: 4, full: 10 };

// ---- Buildings -------------------------------------------------------------------------------
// cat: home | work | shop | service | transit | decor | landmark
// hours: [open, close] in game hours. jobs: worker slots. rate: output per present worker per hour.
// Staffing: a building with `crew` runs while it has hired workers (plants, buses, boats, ferry,
// plane). Any other building with jobs serves only while a worker is in the building.
// fleet: trucks a producer may have on the road at once (1 if not given; each level adds one).
// sell: what a customer gets. per: input used per sale. price: what the customer pays.
// shelf: stock held per good, for sale or as input (others hold SHOP_CAP). fee: money from
// outside per present worker per hour. upsell: extra money per sale for each worker in after the
// first (the customer pays the same).
export const BUILDINGS = {
  road: { cat: 'road', cost: 8, rank: 1 },
  avenue: { cat: 'road', cost: 40, rank: 5 }, // paint over a road to upgrade it (AVENUE)
  house: { cat: 'home', size: [1, 1], cost: 120, upkeep: 0, units: 1, rent: 8, rank: 1 },
  flats: { cat: 'home', size: [1, 1], cost: 480, upkeep: 1, units: 4, rent: 7, power: true, rank: 2 },
  tower: { cat: 'home', size: [1, 1], cost: 1800, upkeep: 5, units: 16, rent: 7, power: true, rank: 4 },
  farm: { cat: 'work', size: [2, 2], cost: 240, upkeep: 1, jobs: 3, hours: [6, 17], makes: 'crops', rate: 3.5, rank: 1 },
  mill: { cat: 'work', size: [1, 1], cost: 220, upkeep: 1, jobs: 2, hours: [7, 17], makes: 'wood', rate: 3, forest: true, rank: 1 },
  workshop: { cat: 'work', size: [1, 1], cost: 360, upkeep: 2, jobs: 3, hours: [8, 18], makes: 'wares', uses: 'wood', rate: 1.6, power: true, rank: 2 },
  // an office sells services out of town: its fee counts as exports
  office: { cat: 'work', size: [2, 2], cost: 2400, upkeep: 6, jobs: 20, hours: [9, 17], fee: 2.0, power: true, rank: 4 },
  // a city farm under glass: many workers, crops all year
  greenhouse: { cat: 'work', size: [2, 2], cost: 1400, upkeep: 5, jobs: 10, hours: [6, 18], makes: 'crops', rate: 3.2, fleet: 3, power: true, rank: 4 },
  factory: { cat: 'work', size: [2, 2], cost: 1800, upkeep: 8, jobs: 10, hours: [7, 19], makes: 'wares', uses: 'wood', rate: 1.4, shelf: 120, fleet: 2, power: true, rank: 4 },
  market: { cat: 'shop', size: [1, 1], cost: 200, upkeep: 1, jobs: 2, hours: [7, 19], sell: 'food', takes: ['crops', 'fish'], per: 1, price: 3, rank: 1 },
  bakery: { cat: 'shop', size: [1, 1], cost: 260, upkeep: 1, jobs: 2, hours: [6, 15], sell: 'food', takes: ['crops'], per: 0.6, price: 3, rank: 1 },
  cafe: { cat: 'shop', size: [1, 1], cost: 300, upkeep: 1, jobs: 2, hours: [9, 21], sell: 'meal', takes: ['crops', 'fish'], per: 0.5, price: 6, power: true, attraction: 2, rank: 2 },
  store: { cat: 'shop', size: [1, 1], cost: 300, upkeep: 1, jobs: 2, hours: [9, 20], sell: 'wares', takes: ['wares'], per: 1, price: 6, power: true, attraction: 1, rank: 2 },
  mall: { cat: 'shop', size: [2, 2], cost: 2000, upkeep: 6, jobs: 8, hours: [9, 21], sell: 'wares', takes: ['wares'], per: 1, price: 6, shelf: 120, upsell: 0.1, power: true, attraction: 4, rank: 4 },
  park: { cat: 'service', size: [1, 1], cost: 140, upkeep: 1, fun: 30, attraction: 2, rank: 1 },
  beachhut: { cat: 'service', size: [1, 1], cost: 160, upkeep: 1, fun: 28, price: 1, attraction: 3, sand: true, rank: 1 },
  plaza: { cat: 'service', size: [2, 2], cost: 420, upkeep: 2, fun: 26, attraction: 3, walk: true, rank: 3 },
  clinic: { cat: 'service', size: [1, 1], cost: 560, upkeep: 6, jobs: 2, hours: [7, 20], heal: 35, price: 4, power: true, rank: 3 },
  school: { cat: 'service', size: [2, 2], cost: 720, upkeep: 7, jobs: 2, hours: [8, 15], seats: 30, power: true, rank: 3 },
  // the space program: one per town. Missions are funded from its sheet (MISSIONS, src/sim/space.js)
  spaceport: { cat: 'service', size: [2, 2], cost: 20000, upkeep: 40, jobs: 12, hours: [8, 18], crew: true, power: true, attraction: 4, unique: true, rank: 8 },
  hotel: { cat: 'service', size: [1, 1], cost: 860, upkeep: 3, jobs: 3, hours: [0, 24], rooms: 8, price: 18, power: true, attraction: 2, rank: 3 },
  power: { cat: 'service', size: [2, 2], cost: 900, upkeep: 10, radius: 13, rank: 2 }, // automatic: no staff
  busstop: { cat: 'transit', size: [1, 1], cost: 60, upkeep: 0.5, rank: 2 },
  depot: { cat: 'transit', size: [1, 1], cost: 420, upkeep: 4, jobs: 1, hours: [6, 22], crew: true, rank: 2 },
  tree: { cat: 'decor', size: [1, 1], cost: 12, upkeep: 0, rank: 1 },
  // Landmarks sit on fixed sites. The player opens them. They cannot move.
  station: { cat: 'landmark', size: [4, 2], cost: 0, upkeep: 0, rank: 1 },
  pier: { cat: 'landmark', size: [2, 2], cost: 0, upkeep: 1, jobs: 3, hours: [5, 18], makes: 'fish', boats: 2, rank: 1 },
  ferry: { cat: 'landmark', size: [2, 2], cost: 1400, upkeep: 6, jobs: 2, hours: [7, 21], crew: true, rank: 3 },
  airstrip: { cat: 'landmark', size: [2, 9], cost: 3200, upkeep: 14, jobs: 3, hours: [8, 20], crew: true, rank: 4 },
};

// The space program, a sink for a rich city. Each mission costs money and days of work at the
// launch site; each launch draws tourists for good, adds fame, and makes residents proud for a while.
// Past the last mission come deep-space probes, each twice the cost of the one before.
export const MISSIONS = [
  { id: 'moon', cost: 50000, days: 3 },
  { id: 'mars', cost: 120000, days: 5 },
  { id: 'jupiter', cost: 300000, days: 7 },
  { id: 'saturn', cost: 750000, days: 10 },
  { id: 'stars', cost: 2000000, days: 14 },
];
export const SPACE = { launchHour: 12, pride: 5, prideDays: 3, fame: 8, attraction: 3 };

export const BUILD_MENU = [
  { tab: 'roads', items: ['road', 'avenue', 'busstop', 'depot'] },
  { tab: 'homes', items: ['house', 'flats', 'tower'] },
  { tab: 'work', items: ['farm', 'mill', 'workshop', 'greenhouse', 'factory', 'office', 'power'] },
  { tab: 'shops', items: ['market', 'bakery', 'cafe', 'store', 'mall'] },
  { tab: 'fun', items: ['park', 'beachhut', 'plaza', 'tree', 'clinic', 'school', 'hotel', 'spaceport'] },
];

// ---- Ranks -----------------------------------------------------------------------------------
export const RANKS = [
  { id: 1, need: {} },
  // the start town has a market, a bakery and a farm: rank 2 asks for wood and for a first draw for tourists
  { id: 2, need: { pop: 30, built: { mill: 1, beachhut: 1 } } },
  { id: 3, need: { pop: 60, appeal: 50, built: { cafe: 1, power: 1 } } },
  // `runs`: the terminal must be open and must complete one trip
  { id: 4, need: { pop: 120, tourists: 14, runs: ['ferry'] } },
  { id: 5, need: { pop: 180, fund: 6000, runs: ['airstrip'] } },
  // the city ranks need the tower tier. mood: town average. jobs: % of adults with a job.
  // exports: money from outside yesterday (goods and office fees). levels: buildings at level 3.
  { id: 6, need: { pop: 400, mood: 65, built: { tower: 3, office: 1 } } },
  { id: 7, need: { pop: 800, jobs: 90, exports: 4000, built: { mall: 1, factory: 1 } } },
  { id: 8, need: { pop: 1500, appeal: 55, levels: 40, fund: 30000 } },
];

// Two building types side by side give a bonus. `to` lists the types that get the bonus.
export const COMBOS = [
  { id: 'morning', a: 'bakery', b: 'cafe', sales: 0.25, to: ['bakery', 'cafe'] },
  { id: 'catch', a: 'market', b: 'pier', sales: 0.2, to: ['market'] },
  { id: 'bazaar', a: 'market', b: 'store', sales: 0.15, to: ['market', 'store'] },
  { id: 'timber', a: 'workshop', b: 'mill', rate: 0.25, to: ['workshop'] },
  { id: 'garden', a: 'house', b: 'park', appeal: 8, to: ['house'] },
  { id: 'seaside', a: 'hotel', b: 'beachhut', sales: 0.3, to: ['hotel'] },
  { id: 'playyard', a: 'school', b: 'park', learn: 0.3, to: ['school'] },
  { id: 'quiet', a: 'clinic', b: 'park', heal: 0.3, to: ['clinic'] },
];

// ---- People ----------------------------------------------------------------------------------
export const PEOPLE = {
  wageBase: 1.0, // per hour at work
  wageSkill: 0.15, // extra per hour per skill point
  foodPerUnit: 40,
  mealFood: 50,
  foodDecay: { child: 3, adult: 4, elder: 3.4 }, // per hour
  restDecay: 4,
  restGain: 10,
  funDecay: 3,
  funAtHome: 2, // gain per hour awake at home
  waresDecayDay: 9,
  waresPerUnit: 45,
  carPrice: 150,
  carWallet: 220,
  carLife: 45, // days: then the car is worn out, and the family buys a new one when it can
  carResale: 0.5, // share of the price the garage gives back to a family short of the rent
  longWalk: 14, // tiles: beyond this a bus or a car is worth a look
  farCommute: 120, // minutes: at the job fair, a worker this far from work takes a free job much nearer home
  maxFoodBuy: 3, // units per household member per trip
  growDays: 12, // a child becomes an adult after this many days in town
  pension: 5, // per elder per day, paid by the fund
  sickAt: 40, // health below this sends a person to the clinic
  lunch: [11.5, 12.5], // lunch break starts: workers alternate between the two
  moodW: { food: 0.22, rest: 0.12, fun: 0.18, health: 0.3, appeal: 0.3, wares: 0.08 },
};

// Appeal sources: [radius, amount]. Negative is pollution.
export const APPEAL = {
  base: 40,
  water: [3, 8],
  forest: [2, 5],
  park: [4, 14],
  plaza: [5, 14],
  tree: [2, 4],
  beachhut: [3, 6],
  school: [7, 5],
  clinic: [7, 5],
  power: [7, -26],
  workshop: [3, -10],
  factory: [5, -18],
  mill: [2, -6],
  farm: [2, -2],
  greenhouse: [2, -2],
  depot: [2, -4],
};

export const FIRST_NAMES = ['Adi', 'Ayu', 'Bayu', 'Citra', 'Dewi', 'Eka', 'Fajar', 'Gita', 'Hana', 'Indra', 'Joko', 'Kirana', 'Lestari', 'Made', 'Nina', 'Oka', 'Putri', 'Rama', 'Sari', 'Tono', 'Umi', 'Wulan', 'Yoga', 'Zaki', 'Bima', 'Laras', 'Rizal', 'Tari', 'Galih', 'Nadia', 'Arif', 'Mega', 'Dimas', 'Intan', 'Rudi', 'Sekar'];
export const FAMILY_NAMES = ['Kelip', 'Santoso', 'Wirawan', 'Halim', 'Pratama', 'Lubis', 'Siregar', 'Nugroho', 'Hartono', 'Tanjung', 'Saputra', 'Wijaya', 'Kusuma', 'Rahman', 'Setiawan', 'Gunawan'];

// ---- Life: traits, likes, ties, families, wishes, titles -------------------------------------
// Every resident has one trait and one favorite kind of place. The person sheet names both.
export const TRAITS = ['foodie', 'outdoorsy', 'homebody', 'diligent', 'social'];
export const FAVORITES = ['cafe', 'park', 'beachhut', 'plaza', 'store', 'market', 'bakery'];
export const OUTDOOR = new Set(['park', 'plaza', 'beachhut']);
export const LIFE = {
  // trait effects
  foodieHungry: 55, // a foodie goes to the cafe below this food (others: 40)
  foodieFun: 15, // extra fun from a cafe meal
  outdoorFun: 1.5, // fun multiplier at parks, plazas and beach huts
  homebodyFun: 85, // fun at home rises to this (others: 70)
  diligentSkill: 1.5, // skill grows this much faster at work
  socialMeet: 2, // meeting chance multiplier
  socialMood: 1.5, // friend mood multiplier
  // a visit to the favorite kind of place
  favFun: 10,
  treatMood: 5,
  treatMin: 600, // minutes the good memory lasts
  // ties: people meet where they linger (fun, meals, school)
  meetChance: 0.3,
  meetLook: 5, // how many others in the room one arrival looks at
  newTie: 15,
  metGain: 12,
  friendAt: 30, // a tie at or above this is a friend
  loveAt: 50, // two single adult friends may become sweethearts from here
  loveChance: 0.35,
  weddingAt: 80,
  maxTies: 4,
  fadeAfter: 3, // days without a meeting before a tie fades
  fade: 3, // per day
  friendMood: 3,
  friendMoodMax: 6,
  sweetheartMood: 3,
  spouseMood: 5,
  lonelyDays: 6,
  lonelyMood: -3,
  weddingFame: 2,
  // families
  maxMembers: 5,
  babyChance: 0.06, // per day, for a married couple at home with money and a good mood
  babyMood: 55,
  babyCost: 30,
  // wishes: a resident asks for something the player can build
  wishMax: 3,
  wishDays: 3,
  wishReward: 100, // plus 50 per rank
  wishFame: 3,
  wishMood: 8,
  wishMoodMin: 2 * 1440,
  wishNear: 5, // tiles: "near my home"
  // titles by skill: novice, skilled, expert, master
  titles: [3, 6, 9],
};

// ---- Levels ----------------------------------------------------------------------------------
// A building can rise to level 3, as in a Kairosoft game. A level costs a multiple of the build
// cost and needs a rank. Each level above 1 adds the bonus that fits what the building does.
export const UPGRADE = {
  max: 3,
  cost: { 2: 1.5, 3: 3 }, // times the build cost
  rank: { 2: 2, 3: 4 },
  upkeep: 0.5, // extra upkeep per level, times the base upkeep
  rate: 0.25, // producers: output
  sales: 0.15, // anything with a price: extra money to the fund per sale; the customer pays the same
  fun: 0.2, // parks, plazas, beach huts: fun per visit
  heal: 0.2, // clinic
  learn: 0.25, // school
  rooms: 4, // hotel
  appeal: 5, // homes: their own appeal
  attraction: 1, // buildings that draw tourists
  jobs: 10, // offices: more desks. A city builds up, not out
};
export const UPGRADABLE = new Set(['house', 'flats', 'tower', 'farm', 'mill', 'workshop', 'greenhouse', 'factory', 'office', 'market', 'bakery', 'cafe', 'store', 'mall', 'park', 'beachhut', 'plaza', 'clinic', 'school', 'hotel']);
