export const LIVERY_PRESETS = [
  {
    id: 'warisan',
    label: 'Warisan',
    hullColor: '#6e3814',
    stripeColor: '#1888cc',
    deckColor: '#9b5b26',
    finish: 'wood'
  },
  {
    id: 'cengal',
    label: 'Cengal',
    hullColor: '#4a230b',
    stripeColor: '#d4a259',
    deckColor: '#8c4f1d',
    finish: 'wood'
  },
  {
    id: 'biru-laut',
    label: 'Biru Laut',
    hullColor: '#0d3b66',
    stripeColor: '#38bdf8',
    deckColor: '#e2e8f0',
    finish: 'gloss'
  },
  {
    id: 'penambang',
    label: 'Penambang',
    hullColor: '#166534',
    stripeColor: '#facc15',
    deckColor: '#fef3c7',
    finish: 'gloss'
  },
  {
    id: 'bmw-m',
    label: 'BMW M Sport',
    hullColor: '#111827',
    stripeColor: '#e11d2e',
    deckColor: '#f8fafc',
    finish: 'bmw-m'
  }
];

export const COLOR_SWATCHES = [
  '#6e3814',
  '#4a230b',
  '#0a1c3a',
  '#0d3b66',
  '#166534',
  '#111827',
  '#c81e2b',
  '#d4a259',
  '#1888cc',
  '#f8fafc'
];

export const FLAG_DECALS = [
  { id: 'none', label: 'No Flag' },
  { id: 'terengganu', label: 'Terengganu' },
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'usa', label: 'USA' },
  { id: 'checkered', label: 'Checkered' }
];

export function getDefaultDesignForBoat(boat) {
  if (boat.id === 'liberty') {
    return {
      preset: 'biru-laut',
      hullColor: '#0a1c3a',
      stripeColor: '#c81e2b',
      deckColor: '#f1f5f9',
      boatName: 'LIBERTY',
      boatNumber: '1',
      flag: 'usa'
    };
  }
  if (boat.id === 'payang') {
    return {
      preset: 'warisan',
      hullColor: '#7a3f15',
      stripeColor: '#1888cc',
      deckColor: '#9b5b26',
      boatName: 'PAYANG',
      boatNumber: '08',
      flag: 'terengganu'
    };
  }
  return {
    preset: 'warisan',
    hullColor: '#4d2812',
    stripeColor: '#0ea5e9',
    deckColor: '#783f18',
    boatName: 'KOLEK',
    boatNumber: '01',
    flag: 'terengganu'
  };
}

export const MOTOR_OPTIONS = [
  {
    id: 'motor-a',
    shortLabel: 'Motor A',
    name: 'Motor A · 540 Brushed / 2836 (1100kV)',
    tag: 'Scale Cruise',
    watts: 185,
    ampDraw: 16,
    baseKmh: 16,
    priceUsd: 24
  },
  {
    id: 'motor-b',
    shortLabel: 'Motor B',
    name: 'Motor B · 3660 Brushless (2000kV)',
    tag: 'Sport Planing',
    watts: 480,
    ampDraw: 36,
    baseKmh: 34,
    priceUsd: 42
  },
  {
    id: 'motor-c',
    shortLabel: 'Motor C',
    name: 'Motor C · 3674 Race Brushless (1900kV)',
    tag: 'F1 High-Speed',
    watts: 740,
    ampDraw: 54,
    baseKmh: 50,
    priceUsd: 58
  }
];

export const BATTERY_OPTIONS = [
  { id: '3s-2200', label: '3S 2200mAh LiPo (11.1V)', mah: 2200, priceUsd: 26 },
  { id: '3s-3300', label: '3S 3300mAh LiPo (11.1V)', mah: 3300, priceUsd: 36 },
  { id: '3s-5000', label: '3S 5000mAh LiPo (11.1V)', mah: 5000, priceUsd: 48 }
];

export const ESC_OPTIONS = [
  { id: 'esc-45', label: '45A Waterproof ESC', amps: 45, priceUsd: 28 },
  { id: 'esc-60', label: '60A Waterproof ESC', amps: 60, priceUsd: 36 },
  { id: 'esc-90', label: '90A Watercooled ESC', amps: 90, priceUsd: 52 }
];

export const PROP_OPTIONS = [
  { id: 'prop-34', label: '34mm 3-Blade', speedMul: 0.93, loadMul: 0.88, priceUsd: 9 },
  { id: 'prop-38', label: '38mm 3-Blade', speedMul: 1.0, loadMul: 1.0, priceUsd: 11 },
  { id: 'prop-42', label: '42mm 2-Blade', speedMul: 1.12, loadMul: 1.18, priceUsd: 14 }
];

export function getDefaultMotorSetupForBoat(boat) {
  if (boat.id === 'liberty') {
    return {
      motorId: 'motor-c',
      batteryId: '3s-5000',
      escId: 'esc-90',
      propId: 'prop-42'
    };
  }
  return {
    motorId: 'motor-a',
    batteryId: '3s-3300',
    escId: 'esc-45',
    propId: 'prop-34'
  };
}

export function estimateSetupPerformance(boat, setup) {
  const motor = MOTOR_OPTIONS.find((m) => m.id === setup.motorId) || MOTOR_OPTIONS[0];
  const battery = BATTERY_OPTIONS.find((b) => b.id === setup.batteryId) || BATTERY_OPTIONS[1];
  const esc = ESC_OPTIONS.find((e) => e.id === setup.escId) || ESC_OPTIONS[0];
  const prop = PROP_OPTIONS.find((p) => p.id === setup.propId) || PROP_OPTIONS[0];

  // Displacement warisan hulls experience wave-drag cap around 26-30 km/h; tunnel F1 Liberty planes cleanly to 56+ km/h
  const isTunnel = boat.id === 'liberty';
  const hullSpeedFactor = isTunnel ? 1.05 : 0.72;
  const rawSpeed = motor.baseKmh * prop.speedMul * hullSpeedFactor;
  const estSpeedKmh = Math.round(isTunnel ? rawSpeed : Math.min(31, rawSpeed));

  // Realistic mixed-throttle duty factor (avg draw ~58% of peak draw)
  const avgDrawA = motor.ampDraw * prop.loadMul * 0.58;
  const usableMah = battery.mah * 0.80; // 80% safe LiPo discharge
  const estRuntimeMin = Math.max(5, Math.round((usableMah / 1000 / avgDrawA) * 60));

  const peakDrawA = Math.round(motor.ampDraw * prop.loadMul);
  const escHeadroomOk = esc.amps >= peakDrawA;
  const escNote = escHeadroomOk
    ? `ESC headroom OK (${peakDrawA}A est. peak vs ${esc.amps}A ESC)`
    : `High load: ~${peakDrawA}A est. peak exceeds ${esc.amps}A ESC — step up ESC`;

  const hardwareKitUsd = 18;
  const ballastUsd = boat.specs.ballastG > 0 ? 8 : 0;

  const partsList = [
    { item: motor.name, spec: motor.tag, qty: 1, unitUsd: motor.priceUsd },
    { item: battery.label, spec: '3S 11.1V Pack', qty: 1, unitUsd: battery.priceUsd },
    { item: esc.label, spec: 'Marine BEC', qty: 1, unitUsd: esc.priceUsd },
    { item: `${prop.label} Propeller`, spec: '4mm Shaft Hub', qty: 1, unitUsd: prop.priceUsd },
    { item: 'Waterproof Servo, Shaft & Rudder Hardware', spec: 'Standard RC Kit', qty: 1, unitUsd: hardwareKitUsd }
  ];

  if (ballastUsd > 0) {
    partsList.push({ item: '280g Fin Ballast Lead Weight', spec: 'Keel stability', qty: 1, unitUsd: ballastUsd });
  }

  const totalUsd = partsList.reduce((sum, p) => sum + p.unitUsd * p.qty, 0);

  return {
    estSpeedKmh,
    estRuntimeMin,
    peakDrawA,
    escHeadroomOk,
    escNote,
    totalUsd,
    partsList
  };
}
