// Canon-grounded data for Runecaster (The Paths of Magic companion mini-game).
// Pure ES module, zero DOM dependencies, offline-only.

function makeCircleWaypoints(count = 16, cx = 0.5, cy = 0.5, r = 0.33) {
  const pts = [];
  for (let i = 0; i <= count; i += 1) {
    const angle = -Math.PI / 2 + (i / count) * Math.PI * 2;
    pts.push([
      Number((cx + Math.cos(angle) * r).toFixed(4)),
      Number((cy + Math.sin(angle) * r).toFixed(4)),
    ]);
  }
  return pts;
}

export const STARTER_RUNES = ['water', 'fire'];

export const RUNES = [
  {
    id: 'water',
    name: 'Tide Wave',
    element: 'Water',
    glyph: 'W',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.55)',
    region: 'Land of Water',
    counters: ['fire', 'wind', 'lightning'],
    counterLabel: 'Fire · Wind · Lightning',
    closed: false,
    lore: 'Drawn like the ebb and crest of coastal tides. Redirects currents, douses flame, and breaks tempest fury.',
    hint: 'Start top-left, sweep down-up-down-up into a crisp wave.',
    waypoints: [
      [0.12, 0.34],
      [0.31, 0.75],
      [0.50, 0.32],
      [0.69, 0.75],
      [0.88, 0.34],
    ],
  },
  {
    id: 'fire',
    name: 'Flame Spire',
    element: 'Fire',
    glyph: '∧',
    color: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.55)',
    region: 'Land of Fire',
    counters: ['trees', 'undead'],
    counterLabel: 'Trees · Undead',
    closed: false,
    lore: 'A rising tongue of combustion heat. Ignites tangled timber and purges lingering crypt-curses.',
    hint: 'Start bottom-left, climb to the apex, drop bottom-right.',
    waypoints: [
      [0.18, 0.78],
      [0.50, 0.16],
      [0.82, 0.78],
    ],
  },
  {
    id: 'trees',
    name: 'Verdant Root',
    element: 'Trees',
    glyph: 'V',
    color: '#34d399',
    glow: 'rgba(52, 211, 153, 0.55)',
    region: 'Land of Trees',
    counters: ['earth'],
    counterLabel: 'Earth',
    closed: false,
    lore: 'Deep forest roots driving downward to pry open stone and shatter bound clay.',
    hint: 'Start top-left, dive to the root tip, rise top-right.',
    waypoints: [
      [0.18, 0.22],
      [0.50, 0.82],
      [0.82, 0.22],
    ],
  },
  {
    id: 'earth',
    name: 'Stone Bastion',
    element: 'Earth',
    glyph: 'L',
    color: '#e09f3e',
    glow: 'rgba(224, 159, 62, 0.55)',
    region: 'Land of Earth',
    counters: ['lightning'],
    counterLabel: 'Lightning',
    closed: false,
    lore: 'A grounded pillar meeting bedrock. Safely sinks roaring voltage into the deep strata.',
    hint: 'Start top-left, drop straight down, slide flat to the right.',
    waypoints: [
      [0.26, 0.18],
      [0.26, 0.78],
      [0.80, 0.78],
    ],
  },
  {
    id: 'wind',
    name: 'Gale Arrow',
    element: 'Wind',
    glyph: '>',
    color: '#5eead4',
    glow: 'rgba(94, 234, 212, 0.55)',
    region: 'Land of Wind',
    counters: ['fire'],
    counterLabel: 'Fire',
    closed: false,
    lore: 'Twin-peaks air pressure sheared into a razor gust that starves open flames of breath.',
    hint: 'Start top-left, pierce out to the right tip, sweep bottom-left.',
    waypoints: [
      [0.24, 0.18],
      [0.78, 0.50],
      [0.24, 0.82],
    ],
  },
  {
    id: 'lightning',
    name: 'Tximistarri Bolt',
    element: 'Lightning',
    glyph: 'Z',
    color: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.55)',
    region: 'Land of Lightning',
    counters: ['water'],
    counterLabel: 'Water',
    closed: false,
    lore: 'A leaping arc of raw storm charge. Tears cleanly across conductive water.',
    hint: 'Across the top, slash diagonally down-left, finish across the bottom.',
    waypoints: [
      [0.22, 0.20],
      [0.78, 0.20],
      [0.22, 0.80],
      [0.78, 0.80],
    ],
  },
  {
    id: 'sun',
    name: 'Solar Halo',
    element: 'Sun',
    glyph: '◯',
    color: '#fde047',
    glow: 'rgba(253, 224, 71, 0.55)',
    region: 'Land of Sun',
    counters: ['darkness', 'undead'],
    counterLabel: 'Darkness · Undead',
    closed: true,
    lore: 'A seamless ring of refracted daylight that pierces shadow shrouds and unmakes the dead.',
    hint: 'Trace one smooth closed ring starting at the top crown.',
    waypoints: makeCircleWaypoints(16, 0.50, 0.50, 0.33),
  },
];

export const RUNE_BY_ID = Object.fromEntries(RUNES.map((r) => [r.id, r]));

export const DIFFICULTIES = {
  standard: {
    id: 'standard',
    label: 'Apprentice',
    hearts: 4,
    timerBonusSec: 3,
    scoreMult: 1.0,
  },
  archmage: {
    id: 'archmage',
    label: 'Archmage',
    hearts: 3,
    timerBonusSec: 0,
    scoreMult: 1.5,
  },
};

export const ENCOUNTERS = [
  {
    id: 'fire_elemental',
    name: 'Fire Elemental',
    region: 'Land of Fire',
    affinity: ['Fire'],
    isBoss: false,
    unlockBefore: null,
    phases: [
      {
        title: 'Surging Blaze',
        affinityLabel: 'Fire',
        cue: 'A fast manifestation of roaring flame leaps toward you — quench its fury!',
        counterRunes: ['water', 'wind'],
        timeLimitSec: 16,
      },
    ],
  },
  {
    id: 'walking_tree',
    name: 'Walking Tree',
    region: 'Land of Trees',
    affinity: ['Trees'],
    isBoss: false,
    unlockBefore: null,
    phases: [
      {
        title: 'Awakened Timber',
        affinityLabel: 'Trees',
        cue: 'An ancient forest sentinel lifts massive bark limbs to bar your path — kindle the spark!',
        counterRunes: ['fire'],
        timeLimitSec: 15,
      },
    ],
  },
  {
    id: 'earth_golem',
    name: 'Earth Golem',
    region: 'Land of Earth',
    affinity: ['Earth'],
    isBoss: false,
    unlockBefore: 'trees',
    phases: [
      {
        title: 'Bound Clay Wall',
        affinityLabel: 'Earth',
        cue: 'Animated rock and clay thunder closer — split its foundation with living growth!',
        counterRunes: ['trees'],
        timeLimitSec: 15,
      },
    ],
  },
  {
    id: 'magnetic_golem',
    name: 'Magnetic Golem',
    region: 'Land of Lightning',
    affinity: ['Lightning'],
    isBoss: false,
    unlockBefore: 'earth',
    phases: [
      {
        title: 'Crackling Arc',
        affinityLabel: 'Lightning',
        cue: 'Floating metallic stones snap with lethal charge — ground the storm into bedrock!',
        counterRunes: ['earth'],
        timeLimitSec: 14,
      },
    ],
  },
  {
    id: 'lava_golem',
    name: 'Lava Golem',
    region: 'Volcanic Pass',
    affinity: ['Fire', 'Earth'],
    isBoss: false,
    unlockBefore: 'wind',
    phases: [
      {
        title: 'Molten Shell',
        affinityLabel: 'Fire',
        cue: 'Searing magma coats the golem’s armor — strip and cool the outer flame!',
        counterRunes: ['water', 'wind'],
        timeLimitSec: 14,
      },
      {
        title: 'Basalt Core',
        affinityLabel: 'Earth',
        cue: 'Hardened stone remains exposed — cleave the cracked boulder apart!',
        counterRunes: ['trees'],
        timeLimitSec: 14,
      },
    ],
  },
  {
    id: 'wind_fury',
    name: 'Wind Fury',
    region: 'Twin Peaks',
    affinity: ['Wind'],
    isBoss: false,
    unlockBefore: null,
    phases: [
      {
        title: 'Razor Vortex',
        affinityLabel: 'Wind',
        cue: 'A howling spiral of mountain air strikes like a hurricane — weigh it down with tide!',
        counterRunes: ['water'],
        timeLimitSec: 13,
      },
    ],
  },
  {
    id: 'swordfish',
    name: 'Swordfish Stalker',
    region: 'Land of Water',
    affinity: ['Water'],
    isBoss: false,
    unlockBefore: 'lightning',
    phases: [
      {
        title: 'Ripping Current',
        affinityLabel: 'Water',
        cue: 'A blade-snouted predator darts through the surf — send a bolt through the sea!',
        counterRunes: ['lightning'],
        timeLimitSec: 13,
      },
    ],
  },
  {
    id: 'fire_avatar',
    name: 'Fire Avatar',
    region: 'Caldera Sanctum',
    affinity: ['Fire', 'Sun'],
    isBoss: true,
    unlockBefore: 'sun',
    phases: [
      {
        title: 'Blinding Flame',
        affinityLabel: 'Fire',
        cue: 'The ancient avatar swings a blazing blade across the caldera — break its heat!',
        counterRunes: ['water', 'wind'],
        timeLimitSec: 13,
      },
      {
        title: 'Ember Lash',
        affinityLabel: 'Fire',
        cue: 'A crackling whip of white-hot fire coils overhead — douse it in full tide!',
        counterRunes: ['water'],
        timeLimitSec: 12,
      },
    ],
  },
  {
    id: 'lich_king',
    name: 'Lich King',
    region: 'Mage Tower Crypt',
    affinity: ['Undead', 'Darkness'],
    isBoss: true,
    unlockBefore: null,
    phases: [
      {
        title: 'Bone Legion',
        affinityLabel: 'Undead',
        cue: 'Fallen soldiers march from the crypt stones — burn or radiate their curse away!',
        counterRunes: ['fire', 'sun'],
        timeLimitSec: 12,
      },
      {
        title: 'Shadow Shroud',
        affinityLabel: 'Darkness',
        cue: 'The crypt lord wraps himself in cold night — shatter the gloom with pure daylight!',
        counterRunes: ['sun'],
        timeLimitSec: 12,
      },
    ],
  },
  {
    id: 'enderdragon',
    name: 'Enderdragon',
    region: 'Portal of Azeroth',
    affinity: ['Darkness', 'Fire', 'Wind'],
    isBoss: true,
    unlockBefore: null,
    phases: [
      {
        title: 'Shadow Veil',
        affinityLabel: 'Darkness',
        cue: 'The nightmare wyrm descends through bruised dusk — pierce the dark with noonlight!',
        counterRunes: ['sun'],
        timeLimitSec: 12,
      },
      {
        title: 'Shadow-Fire Breath',
        affinityLabel: 'Fire',
        cue: 'A river of black flame roars across the portal ridge — starve or quench the blaze!',
        counterRunes: ['water', 'wind'],
        timeLimitSec: 12,
      },
      {
        title: 'Gale Descent',
        affinityLabel: 'Wind · Darkness',
        cue: 'One final tempest dive before Azeroth breaks free — strike with tide or daylight!',
        counterRunes: ['water', 'sun'],
        timeLimitSec: 11,
      },
    ],
  },
];
