// Canon constants, colony sectors, breakthrough technologies, escalating threats,
// and story dilemmas sourced from knowledge/universes/planet-xxxxx/.

export const CANON_CONSTANTS = Object.freeze({
  universe: 'Planet Five-X',
  colonyName: 'Colony Five-X',
  yearsPostLanding: 40,
  settlers: 340,
  children: 60,
  harmonicHz: 0.47,
  crystalSinterRatioPct: 27,
  crystalBrittleLimitPct: 30,
  fusionRedlinePct: 132,
  relayDronesTotal: 30,
  relayDronesDecoy: 6,
  relayDronesUplink: 24,
  railLanceAngleDeg: 38,
  railLanceLengthFt: 6,
  earthLightLagMin: 40,
  replyRoundTrip: '14m 06s',
  primeSequence: Object.freeze([2, 3, 5, 7, 11, 13]),
  maxCycles: 12,
  baseAp: 2,
  redlineCooldown: 2,
  railLanceFirePower: 25,
  storageKey: 'planet_xxxxx_colony_command_v1',
});

export const DIFFICULTIES = Object.freeze({
  standard: Object.freeze({
    id: 'standard',
    label: 'Reclamation Ultimatum',
    shortLabel: 'Standard',
    summary: 'Balanced 18-hour siege. Reach the 38° Rail-Lance shot or hold until Earth intervenes.',
    startResources: { power: 68, oxygen: 76, integrity: 78, morale: 70, alloy: 3, crystal: 2, siphon: 12 },
    threatScale: 1.0,
    siphonScale: 1.0,
    scoreMult: 1.0,
  }),
  hardcore: Object.freeze({
    id: 'hardcore',
    label: '132% Redline',
    shortLabel: 'Hardcore',
    summary: 'Relentless orbital barrage & faster Harvester drilling. Tight margins, 1.4x score.',
    startResources: { power: 58, oxygen: 68, integrity: 70, morale: 64, alloy: 2, crystal: 2, siphon: 20 },
    threatScale: 1.25,
    siphonScale: 1.2,
    scoreMult: 1.4,
  }),
});

export const SECTORS = Object.freeze([
  Object.freeze({
    id: 'mine',
    key: '1',
    name: 'Core-Drill & Kiln',
    lead: 'Cadox',
    role: 'Alloy + Crystal Extraction',
    icon: '⛏',
    shortEffect: '+3 Alloy · +2 Crystal · -5 Power',
    accent: '#f59e0b',
    description: 'Extract basalt alloy and 0.47 Hz singing mantle crystal. Yield doubles once Cold-Plasma Sintering Forge is online.',
  }),
  Object.freeze({
    id: 'reactor',
    key: '2',
    name: 'Fusion Core & Solar',
    lead: 'Jorin',
    role: 'Power Grid Generation',
    icon: '⚡',
    shortEffect: '+22 Power · +1 Alloy',
    accent: '#38bdf8',
    description: 'Balance the subterranean Pinch-Fusion Core and EMP-hardened western solar spine to feed shield and forge loads.',
  }),
  Object.freeze({
    id: 'hydro',
    key: '3',
    name: 'Hydroponics & Atmo 1–2',
    lead: 'Maren',
    role: 'O₂ Scrubbing & Bio-Reserves',
    icon: '🌿',
    shortEffect: '+22 O₂ · +6 Morale · -6 Power',
    accent: '#34d399',
    description: 'Run the glass tunnels and atmospheric louvers to keep 340 settlers breathing and steady crew morale.',
  }),
  Object.freeze({
    id: 'shelter',
    key: '4',
    name: 'Faraday Dome & Manifold',
    lead: 'Nadia & Hal',
    role: 'Hull Repair & Nursery Shield',
    icon: '🛡',
    shortEffect: '+20 Integrity · +8 Morale · -2 Alloy · -4 Power',
    accent: '#a78bfa',
    description: 'Seal breached bulkheads above the sixty children under the Faraday arch. Alloy cost drops to 0 with Sintering Forge.',
  }),
  Object.freeze({
    id: 'sortie',
    key: '5',
    name: 'Strider-IV Field Sortie',
    lead: 'Cadox & Ren',
    role: 'Brace Threat & Stall Siphon',
    icon: '🚙',
    shortEffect: 'Brace -50% Threat · -9% Siphon · -10 Power · -1 Alloy',
    accent: '#fb7185',
    description: 'Roll the six-wheel mag-lev crawler into the basalt narrows to disrupt incoming fire and shave progress off Korr’s Bore-Rig.',
  }),
]);

export const TECHS = Object.freeze([
  Object.freeze({
    id: 'sky_shield',
    key: 'Q',
    name: 'MHD Plasma Sky-Shield',
    chapter: 'Ch 1 & 4',
    shortName: 'Sky-Shield',
    cost: Object.freeze({ alloy: 3, crystal: 2, power: 12 }),
    requires: Object.freeze([]),
    effect: 'Halves orbital threat damage & restores +4 Integrity/cycle.',
    canon: 'Cyan-teal magnetohydrodynamic canopy anchored across Atmospheric Processors 1 and 2.',
  }),
  Object.freeze({
    id: 'sinter_forge',
    key: 'W',
    name: 'Cold-Plasma Sintering Forge',
    chapter: 'Ch 5 & 7',
    shortName: 'Sinter Forge',
    cost: Object.freeze({ alloy: 4, crystal: 3, power: 10 }),
    requires: Object.freeze([]),
    effect: 'Doubles Mine Alloy/Crystal yield & cuts Dome repair Alloy cost to 0.',
    canon: 'Argon-basalt vapor deposition at 27% crystal ratio (strictly below the 30% brittle threshold).',
  }),
  Object.freeze({
    id: 'mantle_collar',
    key: 'E',
    name: 'Mantle Resonator Collar',
    chapter: 'Ch 5',
    shortName: 'Mantle Collar',
    cost: Object.freeze({ alloy: 4, crystal: 4, power: 14 }),
    requires: Object.freeze([]),
    effect: 'Cuts Harvester Siphon climb by 50% each cycle & stabilizes quakes.',
    canon: 'Diamondoid collar welded directly onto the 0.47 Hz planetary superconductor lattice.',
  }),
  Object.freeze({
    id: 'swarm_relay',
    key: 'R',
    name: 'Phased-Array Swarm-Relay',
    chapter: 'Ch 6 & 9',
    shortName: 'Swarm-Relay',
    cost: Object.freeze({ alloy: 3, crystal: 3, power: 12 }),
    requires: Object.freeze([]),
    effect: 'After 1-cycle Earth light lag: halves orbital damage, +14 Morale, +1 AP in Act III.',
    canon: '30 scout drones (6 decoys, 24 uplink nodes) beaming unedited proof across 40 light-minutes to Sora Chen.',
  }),
  Object.freeze({
    id: 'rail_lance',
    key: 'T',
    name: '38° Tectonic Rail-Lance',
    chapter: 'Ch 7 & 9',
    shortName: '38° Rail-Lance',
    cost: Object.freeze({ alloy: 5, crystal: 5, power: 18 }),
    requires: Object.freeze(['sinter_forge', 'mantle_collar']),
    effect: 'Arms the 6-ft diamondoid lance. Fire (F) at 25+ Power to sever the siphon and WIN!',
    canon: 'Tungsten-cored sintered diamondoid rail-lance mounted on Strider-IV at the 38° caldera overlook.',
  }),
]);

export const THREATS = Object.freeze([
  Object.freeze({
    cycle: 1, clock: 'T-18:00', act: 'Act I', source: 'orbital',
    title: 'Eclipse & Drop-Skiff Wave 1',
    detail: 'ISV Meridian Crown blacks out the sun and drops kinetic skiffs on the Landing Pad.',
    power: 7, oxygen: 5, integrity: 7, morale: 4, siphon: 7,
  }),
  Object.freeze({
    cycle: 2, clock: 'T-16:20', act: 'Act I', source: 'orbital',
    title: 'Directive #40-R Jamming Sweep',
    detail: 'Orbital carrier locks jamming over Five-X while skiff recon hits the perimeter.',
    power: 8, oxygen: 6, integrity: 8, morale: 5, siphon: 8,
  }),
  Object.freeze({
    cycle: 3, clock: 'T-14:40', act: 'Act I', source: 'planetary',
    title: 'Class IX Bore-Rig Touchdown',
    detail: 'Korr slams the Harvester Bore-Rig into the Northern Fault past the solar spine.',
    power: 9, oxygen: 6, integrity: 10, morale: 5, siphon: 11,
  }),
  Object.freeze({
    cycle: 4, clock: 'T-12:50', act: 'Act I', source: 'orbital',
    title: 'Microwave Sweep & Basalt Drones',
    detail: 'Three hunter-drones harry the narrows while orbital microwaves scorch Processor 2.',
    power: 10, oxygen: 8, integrity: 11, morale: 5, siphon: 10,
  }),
  Object.freeze({
    cycle: 5, clock: 'T-11:00', act: 'Act II', source: 'seismic',
    title: '0.47 Hz Gravimetric Shear',
    detail: 'Floating shale rips upward from the fault as the Bore-Rig bites into mantle crystal.',
    power: 9, oxygen: 8, integrity: 12, morale: 6, siphon: 12,
  }),
  Object.freeze({
    cycle: 6, clock: 'T-09:15', act: 'Act II', source: 'orbital',
    title: 'Ion Storm Blackout Curtain',
    detail: 'Directorate orbital batteries blind the ridge to block any Earth uplink.',
    power: 12, oxygen: 8, integrity: 11, morale: 7, siphon: 12,
  }),
  Object.freeze({
    cycle: 7, clock: 'T-07:30', act: 'Act II', source: 'seismic',
    title: 'Harvester Pre-Charge (40% → 70%)',
    detail: 'Thermal shockwaves race through the kiln tunnels and workshop rafters.',
    power: 11, oxygen: 9, integrity: 13, morale: 7, siphon: 14,
  }),
  Object.freeze({
    cycle: 8, clock: 'T-05:45', act: 'Act II', source: 'planetary',
    title: 'Caldera Rift Fracture',
    detail: 'A glowing chasm tears between the Solar Arrays and the Garage ramp.',
    power: 13, oxygen: 9, integrity: 14, morale: 8, siphon: 13,
  }),
  Object.freeze({
    cycle: 9, clock: 'T-04:00', act: 'Act III', source: 'orbital',
    title: 'Hammer-Pulses on the Sky-Shield',
    detail: 'Meridian Crown batters the cyan canopy white-hot while sixty children shelter below.',
    power: 14, oxygen: 10, integrity: 16, morale: 8, siphon: 15,
  }),
  Object.freeze({
    cycle: 10, clock: 'T-02:30', act: 'Act III', source: 'orbital',
    title: 'Processor Two Polarity Collapse',
    detail: 'Sustained orbital glare pushes the secondary shield anchor past thermal limits.',
    power: 15, oxygen: 11, integrity: 16, morale: 9, siphon: 15,
  }),
  Object.freeze({
    cycle: 11, clock: 'T-01:15', act: 'Act III', source: 'seismic',
    title: 'Harvester Redline (85% Cascade)',
    detail: 'Crustal tremors buckle the 38° firing ridge—seconds before irreversible split.',
    power: 15, oxygen: 11, integrity: 17, morale: 9, siphon: 16,
  }),
  Object.freeze({
    cycle: 12, clock: 'T-00:14', act: 'Act III', source: 'orbital',
    title: 'Final Ultimatum & Prime Threshold',
    detail: 'Final cycle to sever the siphon at 38° or hold until Sora Chen halts Directive #40-R!',
    power: 16, oxygen: 12, integrity: 18, morale: 10, siphon: 17,
  }),
]);

export const DILEMMAS = Object.freeze({
  2: Object.freeze({
    id: 'lyra_rescue',
    cycle: 2,
    clock: 'T-16:20',
    title: 'Dr. Lyra Vance’s Wrecked Survey Craft',
    speaker: 'Command Center · Ch 2–3',
    prompt: 'A Directorate xenogeologist is pinned beyond the western solar array transmitting an encrypted rescue plea. She claims Korr’s Bore-Rig will fracture Five-X’s crust.',
    choices: Object.freeze([
      Object.freeze({
        id: 'rescue_lyra',
        label: 'Rescue Lyra in Strider-IV',
        summary: '-8 Power · +3 Crystal · -10% Siphon · +8 Morale',
        delta: { power: -8, crystal: 3, siphon: -10, morale: 8 },
        log: 'Cadox hauled Dr. Lyra Vance clear; her seismic model shaved 10% off the Harvester threat and exposed rich crystal veins.',
      }),
      Object.freeze({
        id: 'hold_perimeter',
        label: 'Hold Colony Perimeter',
        summary: '+10 Integrity · +2 Alloy · -4 Morale',
        delta: { integrity: 10, alloy: 2, morale: -4 },
        log: 'Crew fortified the inner bulkhead and salvaged pad plating while staying inside the dome.',
      }),
    ]),
  }),
  4: Object.freeze({
    id: 'processor_burnout',
    cycle: 4,
    clock: 'T-12:50',
    title: 'Processor 2 Microwave Burnout',
    speaker: 'Maren & Cadox · Ch 4',
    prompt: 'Orbital microwave bursts scorch Atmospheric Processor 2’s capacitor bank. Polarity lock is slipping above the Nursery Wing.',
    choices: Object.freeze([
      Object.freeze({
        id: 'hydro_shunt',
        label: 'Shunt Hydroponics Bio-Capacitors',
        summary: '-10 O₂ · +18 Power · +12 Integrity',
        delta: { oxygen: -10, power: 18, integrity: 12 },
        log: 'Maren rerouted half the living glass tunnels as a thermal heat-sink, stabilizing the shield canopy.',
      }),
      Object.freeze({
        id: 'manifold_crawl',
        label: 'Crawl Live Manifold with Cadox',
        summary: '-8 Integrity · +14 Power · +8 Morale · +2 Alloy',
        delta: { integrity: -8, power: 14, morale: 8, alloy: 2 },
        log: 'Cadox swapped the copper bus-shunt through live brine-steam; the crew rallied hard behind his grit.',
      }),
    ]),
  }),
  6: Object.freeze({
    id: 'drone_blackout',
    cycle: 6,
    clock: 'T-09:15',
    title: 'Thirty Wings Into Thunder',
    speaker: 'Ren · Drone Ridge · Ch 6',
    prompt: 'Korr’s orbital batteries saturate the upper ridge with jamming. Ren asks permission to launch six decoy wings as flak bait to open a burst corridor.',
    choices: Object.freeze([
      Object.freeze({
        id: 'sacrifice_decoys',
        label: 'Sacrifice 6 Decoy Wings',
        summary: '-2 Alloy · -8% Siphon · +10 Morale · +1 Crystal',
        delta: { alloy: -2, siphon: -8, morale: 10, crystal: 1 },
        log: 'Six scout decoys drew the flak curtain; twenty-four uplink nodes punched clean telemetry through orbit.',
      }),
      Object.freeze({
        id: 'conserve_hardware',
        label: 'Conserve Drone Hardware',
        summary: '+2 Alloy · +8 Power · -5 Morale',
        delta: { alloy: 2, power: 8, morale: -5 },
        log: 'Ren pulled the wing back inside the hangar, preserving spare alloy and capacitor charge.',
      }),
    ]),
  }),
  8: Object.freeze({
    id: 'faraday_siege',
    cycle: 8,
    clock: 'T-05:45',
    title: 'Siege of the Faraday Dome',
    speaker: 'Jorin & Nadia · Ch 8',
    prompt: 'The Bore-Rig climbs toward redline while orbital lances hammer the shield. Do we push the Pinch-Fusion Core to 132% or lock down the Nursery Arch?',
    choices: Object.freeze([
      Object.freeze({
        id: 'push_core_132',
        label: 'Push Fusion Core to 132%',
        summary: '+28 Power · -8 Integrity · +1 AP Now',
        delta: { power: 28, integrity: -8, ap: 1 },
        log: 'Jorin pinned the transfer bar to 132% load for ninety golden seconds—power surged across the firing ridge!',
      }),
      Object.freeze({
        id: 'seal_nursery',
        label: 'Seal Nursery Arch with Nadia',
        summary: '+14 Integrity · +12 Morale · -6 Power',
        delta: { integrity: 14, morale: 12, power: -6 },
        log: 'Nadia calmed all sixty children beneath the reinforced Faraday arch while Maren welded the outer bulkhead tight.',
      }),
    ]),
  }),
});

export function getSectorById(id) {
  return SECTORS.find((s) => s.id === id) || null;
}

export function getTechById(id) {
  return TECHS.find((t) => t.id === id) || null;
}

export function getThreatForCycle(cycle) {
  const idx = Math.max(0, Math.min(THREATS.length - 1, cycle - 1));
  return THREATS[idx];
}
