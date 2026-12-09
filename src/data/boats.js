export const BOATS = [
  {
    id: 'kolek-lincang',
    name: 'Kolek Lincang',
    fullName: 'Perahu Kolek Lincang',
    collection: 'Terengganu Warisan',
    collectionId: 'warisan',
    tag: 'Pesisir • Lincah',
    photo: './photos/kolek-lincang.jpg',
    modes: ['rc', 'static'],
    defaultMode: 'rc',
    modeLabel: 'RC + Static',
    difficulty: 'Intermediate',
    difficultyLevel: 2,
    buildTime: '10–14 hrs',
    specs: {
      lengthMm: 800,
      lengthLabel: '80 cm',
      beamMm: 144,
      heightMm: 290,
      materialMm: 4.0,
      materialLabel: '4mm Plywood',
      estKg: '0.93',
      cgMm: 368,
      ballastG: 280,
      motor: '540 Brushed / 2836 (1100kV)',
      esc: '45A–60A Waterproof',
      lipo: '2S–3S 3300mAh LiPo',
      prop: '34–38mm 3-Blade',
      a4Pages: 26,
      laserPartsRc: 17,
      laserPartsStatic: 15,
      laserSheets: 1,
      sheetSizeRc: '1047 × 1601 mm',
      sheetSizeStatic: '1047 × 1503 mm',
      plywoodFitNote: 'Master laser nest is 1047×1601 mm; on standard 1000×500 mm plywood, cut across 3–4 sheets (all single parts ≤ 800 mm).',
      livery: 'Varnished Cengal / Sky-Blue & Crimson Waterline / Bangau & Caping'
    },
    files: {
      a4Html: './templates/kolek-lincang-a4.html',
      svg: './downloads/kolek-lincang-laser.svg',
      dxf: './downloads/kolek-lincang.dxf',
      svgFilename: 'Kolek-Lincang-80cm-Laser.svg',
      dxfFilename: 'Kolek-Lincang-80cm-Laser.dxf',
      note: 'Full 1:1 mm laser sheet (1047 × 1601 mm) with red CUT & green SCORE layers.'
    },
    hullParams: {
      id: 'kolek',
      beamRatio: 0.18,
      depthRatio: 0.125,
      bowLift: 0.26,
      sternLift: 0.24,
      rocker: 0.052,
      deadriseMid: 24,
      flareRatio: 0.22,
      fullnessPow: 0.85,
      hasBangau: true,
      hasCaping: true,
      cgFromStern: 0.46
    },
    parts: {
      hull: [
        { code: 'KEEL_SPINE_x1', name: 'Center Keel Spine', dim: '800 mm', note: 'Egg-crate spine · 4mm ply', qty: 1 },
        { code: 'V_BOTTOM_PORT', name: 'Panel Tapak Bawah (Port)', dim: 'Unfolded strip', note: 'Vertical flute / grain', qty: 1 },
        { code: 'V_BOTTOM_STBD', name: 'Panel Tapak Bawah (Stbd)', dim: 'Mirrored strip', note: 'Vertical flute / grain', qty: 1 },
        { code: 'SIDE_WALL_PORT', name: 'Dinding Sisi / Topside (Port)', dim: 'Unfolded strip', note: 'Score inner bow curve', qty: 1 },
        { code: 'SIDE_WALL_STBD', name: 'Dinding Sisi / Topside (Stbd)', dim: 'Mirrored strip', note: 'Score inner bow curve', qty: 1 },
        { code: 'FRAME_F1', name: 'Bulkhead F1 (Bow Seal)', dim: 'X = 112 mm', note: 'Dinding kedap / apungan', qty: 1 },
        { code: 'FRAME_F2', name: 'Bulkhead F2 (Bow Seal)', dim: 'X = 208 mm', note: 'Dinding kedap / apungan', qty: 1 },
        { code: 'FRAME_F3', name: 'Bulkhead F3 (RC Bay)', dim: 'X = 304 mm', note: 'Rangka ruang RC', qty: 1 },
        { code: 'FRAME_F4', name: 'Bulkhead F4 (RC Bay)', dim: 'X = 400 mm', note: 'Rangka ruang RC', qty: 1 },
        { code: 'FRAME_F5', name: 'Bulkhead F5 (RC Bay)', dim: 'X = 496 mm', note: 'Rangka ruang RC', qty: 1 },
        { code: 'FRAME_F6', name: 'Bulkhead F6 (Stern Seal)', dim: 'X = 600 mm', note: 'Dinding kedap / apungan', qty: 1 },
        { code: 'FRAME_F7', name: 'Bulkhead F7 (Stern Seal)', dim: 'X = 696 mm', note: 'Dinding kedap / apungan', qty: 1 }
      ],
      rc: [
        { code: 'RC_HATCH_LID', name: 'Penutup Hatch Kalis Air RC', dim: '254 × 75 mm', note: 'Seal with marine hatch tape', qty: 1 },
        { code: 'RC_BATTERY_TRAY', name: 'Dulang Bateri RC', dim: '2S–3S 3300mAh', note: 'Center midships tray', qty: 1 },
        { code: 'RC_MOTOR_SERVO_PLATE', name: 'Plat Motor & Servo RC', dim: '96 × 34 mm', note: '540 / 2836 motor + rudder servo', qty: 1 },
        { code: 'RC_BALLAST_FIN_1_2', name: 'Sirip Pemberat / Ballast Fin', dim: '2-ply laminated', note: 'Add ~280g lead ballast bulb', qty: 2 }
      ],
      static: [
        { code: 'DISPLAY_STAND_1_2', name: 'Tapak Stand Paparan', dim: '2-cradle base', note: 'Display cradle supports', qty: 2 },
        { code: 'BANGAU_x2', name: 'Hiasan Bangau & Caping', dim: 'Bow & Stern pair', note: 'Carved bird + daun sireh caping', qty: 1 }
      ]
    },
    buildSteps: [
      {
        id: 'step-1',
        title: 'Print 1:1 A4 Templates or Laser Cut 4mm Ply',
        summary: 'Print all 26 A4 landscape sheets at 100% scale (verify the 100mm calibration bar) or laser cut 4mm plywood (17 RC / 15 Static parts).',
        badge: '26 A4 Pages · 4.0mm Ply'
      },
      {
        id: 'step-2',
        title: 'Assemble Egg-Crate Frame (Keel + F1–F7)',
        summary: 'Slot Center Keel Spine (800mm) and Bulkheads F1–F7 at strictly 90° square before gluing. Laminate 2 layers for the Ballast Fin.',
        badge: 'F1–F7 @ 90° Square'
      },
      {
        id: 'step-3',
        title: 'Wrap Hull Skins (V-Bottom & Side Walls)',
        summary: 'Ensure vertical grain/flute orientation. Score along green interior bend lines to wrap the swept bow and stern curves smoothly.',
        badge: 'Port & Stbd Skins'
      },
      {
        id: 'step-4',
        title: 'Pack EPE Buoyancy & Seal RC Electronics Bay',
        summary: 'Fill bow (F1–F2) and stern (F6–F7) chambers with EPE buoyancy foam. Seal all internal RC bay corners with epoxy or marine silicone.',
        badge: 'Watertight F1–F2 / F6–F7'
      },
      {
        id: 'step-5',
        title: '50/50 PVA Primer + 160gsm Fiberglass & Epoxy',
        summary: 'Brush a 50% PVA / 50% water seal coat until dry, then laminate 1–2 layers of 160gsm fiberglass cloth + epoxy resin for wave strength.',
        badge: '160gsm Fiberglass'
      },
      {
        id: 'step-6',
        title: 'Rig Powertrain, 280g Ballast & Balance CG (or Static Sail)',
        summary: 'RC: Fit 540/2836 (1100kV) motor, 45–60A ESC, 2S–3S 3300mAh LiPo, 34–38mm 3-blade prop, ~280g fin ballast & balance CG 368mm from stern. Static: Fit Bangau, Caping & lug sail.',
        badge: 'CG 368mm · 280g Ballast'
      }
    ]
  },
  {
    id: 'payang',
    name: 'Payang',
    fullName: 'Perahu Payang',
    collection: 'Terengganu Warisan',
    collectionId: 'warisan',
    tag: 'Laut Dalam • Warisan',
    photo: './photos/payang.jpg',
    modes: ['rc', 'static'],
    defaultMode: 'rc',
    modeLabel: 'RC + Static',
    difficulty: 'Intermediate',
    difficultyLevel: 2,
    buildTime: '10–14 hrs',
    specs: {
      lengthMm: 800,
      lengthLabel: '80 cm',
      beamMm: 172,
      heightMm: 281,
      materialMm: 4.0,
      materialLabel: '4mm Plywood',
      estKg: '1.11',
      cgMm: 360,
      ballastG: 280,
      motor: '540 Brushed / 2836 (1100kV)',
      esc: '45A–60A Waterproof',
      lipo: '2S–3S 3300mAh LiPo',
      prop: '34–38mm 3-Blade',
      a4Pages: 25,
      laserPartsRc: 17,
      laserPartsStatic: 15,
      laserSheets: 1,
      sheetSizeRc: '965 × 1477 mm',
      sheetSizeStatic: '996 × 1462 mm',
      plywoodFitNote: 'Master laser nest is 965×1477 mm; on standard 1000×500 mm plywood, cut across 3–4 sheets (all single parts ≤ 800 mm).',
      livery: 'Varnished Timber / Sky-Blue Gunwale / Awan Larat Scrollwork & Bangau'
    },
    files: {
      a4Html: './templates/payang-a4.html',
      svg: './downloads/payang-laser.svg',
      dxf: './downloads/payang.dxf',
      svgFilename: 'Payang-80cm-Laser.svg',
      dxfFilename: 'Payang-80cm-Laser.dxf',
      note: 'Full 1:1 mm laser sheet (965 × 1477 mm) with red CUT & green SCORE layers.'
    },
    hullParams: {
      id: 'payang',
      beamRatio: 0.215,
      depthRatio: 0.135,
      bowLift: 0.24,
      sternLift: 0.21,
      rocker: 0.048,
      deadriseMid: 20,
      flareRatio: 0.24,
      fullnessPow: 0.72,
      hasBangau: true,
      hasCaping: false,
      cgFromStern: 0.45
    },
    parts: {
      hull: [
        { code: 'KEEL_SPINE_x1', name: 'Center Keel Spine', dim: '800 mm', note: 'Egg-crate spine · 4mm ply', qty: 1 },
        { code: 'V_BOTTOM_PORT', name: 'Panel Tapak Bawah (Port)', dim: 'Unfolded strip', note: 'Vertical flute / grain', qty: 1 },
        { code: 'V_BOTTOM_STBD', name: 'Panel Tapak Bawah (Stbd)', dim: 'Mirrored strip', note: 'Vertical flute / grain', qty: 1 },
        { code: 'SIDE_WALL_PORT', name: 'Dinding Sisi / Topside (Port)', dim: 'Unfolded strip', note: 'Score inner bow curve', qty: 1 },
        { code: 'SIDE_WALL_STBD', name: 'Dinding Sisi / Topside (Stbd)', dim: 'Mirrored strip', note: 'Score inner bow curve', qty: 1 },
        { code: 'FRAME_F1', name: 'Bulkhead F1 (Bow Seal)', dim: 'X = 112 mm', note: 'Dinding kedap / apungan', qty: 1 },
        { code: 'FRAME_F2', name: 'Bulkhead F2 (Bow Seal)', dim: 'X = 208 mm', note: 'Dinding kedap / apungan', qty: 1 },
        { code: 'FRAME_F3', name: 'Bulkhead F3 (RC Bay)', dim: 'X = 304 mm', note: 'Rangka ruang RC', qty: 1 },
        { code: 'FRAME_F4', name: 'Bulkhead F4 (RC Bay)', dim: 'X = 400 mm', note: 'Rangka ruang RC', qty: 1 },
        { code: 'FRAME_F5', name: 'Bulkhead F5 (RC Bay)', dim: 'X = 496 mm', note: 'Rangka ruang RC', qty: 1 },
        { code: 'FRAME_F6', name: 'Bulkhead F6 (Stern Seal)', dim: 'X = 600 mm', note: 'Dinding kedap / apungan', qty: 1 },
        { code: 'FRAME_F7', name: 'Bulkhead F7 (Stern Seal)', dim: 'X = 696 mm', note: 'Dinding kedap / apungan', qty: 1 }
      ],
      rc: [
        { code: 'RC_HATCH_LID', name: 'Penutup Hatch Kalis Air RC', dim: '254 × 82 mm', note: 'Seal with marine hatch tape', qty: 1 },
        { code: 'RC_BATTERY_TRAY', name: 'Dulang Bateri RC', dim: '2S–3S 3300mAh', note: 'Center midships tray', qty: 1 },
        { code: 'RC_MOTOR_SERVO_PLATE', name: 'Plat Motor & Servo RC', dim: '96 × 34 mm', note: '540 / 2836 motor + rudder servo', qty: 1 },
        { code: 'RC_BALLAST_FIN_1_2', name: 'Sirip Pemberat / Ballast Fin', dim: '2-ply laminated', note: 'Add ~280g lead ballast bulb', qty: 2 }
      ],
      static: [
        { code: 'DISPLAY_STAND_1_2', name: 'Tapak Stand Paparan', dim: '2-cradle base', note: 'Display cradle supports', qty: 2 },
        { code: 'BANGAU_x2', name: 'Hiasan Bangau & Okoh', dim: 'Bow & Stern pair', note: 'Carved bow Bangau + aft Okoh rest', qty: 1 }
      ]
    },
    buildSteps: [
      {
        id: 'step-1',
        title: 'Print 1:1 A4 Templates or Laser Cut 4mm Ply',
        summary: 'Print all 25 A4 landscape sheets at 100% scale (verify the 100mm calibration bar) or laser cut 4mm plywood (17 RC / 15 Static parts).',
        badge: '25 A4 Pages · 4.0mm Ply'
      },
      {
        id: 'step-2',
        title: 'Assemble Egg-Crate Frame (Keel + F1–F7)',
        summary: 'Align Center Keel Spine (800mm) and Bulkheads F1–F7 strictly 90° square. Glue 2 layers together for the Ballast Fin.',
        badge: 'F1–F7 @ 90° Square'
      },
      {
        id: 'step-3',
        title: 'Wrap Hull Skins (Deep-Sea Payang Sheer)',
        summary: 'Keep vertical grain orientation on V-Bottom & Side Wall panels. Score inner green bend lines for smooth high-sheer bow/stern curves.',
        badge: 'Port & Stbd Skins'
      },
      {
        id: 'step-4',
        title: 'Pack EPE Buoyancy & Seal RC Electronics Bay',
        summary: 'Pack bow (F1–F2) and stern (F6–F7) compartments with EPE foam. Seal all internal RC bay joints with epoxy or marine silicone.',
        badge: 'Watertight F1–F2 / F6–F7'
      },
      {
        id: 'step-5',
        title: '50/50 PVA Primer + 160gsm Fiberglass & Awan Larat Finish',
        summary: 'Prime with 50/50 PVA + water, laminate 1–2 layers 160gsm fiberglass + epoxy, then finish sky-blue gunwale & awan larat motif.',
        badge: '160gsm Fiberglass'
      },
      {
        id: 'step-6',
        title: 'Rig Powertrain, 280g Ballast & Balance CG (or Static Sail)',
        summary: 'RC: Fit 540/2836 (1100kV), 45–60A ESC, 2S–3S 3300mAh LiPo, 34–38mm 3-blade prop, ~280g ballast & balance CG 360mm from stern. Static: Fit Bangau, Okoh & lug sail.',
        badge: 'CG 360mm · 280g Ballast'
      }
    ]
  },
  {
    id: 'liberty',
    name: 'Liberty',
    fullName: 'Liberty F1 Tunnel #1',
    collection: 'F1 Amerika',
    collectionId: 'f1',
    tag: 'F1 Racing • Tunnel #1',
    photo: './photos/liberty.jpg',
    modes: ['rc'],
    defaultMode: 'rc',
    modeLabel: 'RC Mode',
    difficulty: 'Advanced',
    difficultyLevel: 3,
    buildTime: '14–18 hrs',
    specs: {
      lengthMm: 800,
      lengthLabel: '80 cm',
      beamMm: 300,
      heightMm: 148,
      materialMm: 4.0,
      materialLabel: '4mm Plywood',
      estKg: '1.01',
      cgMm: 480,
      ballastG: 0,
      motor: '3674 1900kV',
      esc: '90A Waterproof',
      lipo: '4S 5000mAh LiPo',
      prop: '42mm 2-Blade',
      a4Pages: 37,
      laserPartsRc: 21,
      laserPartsStatic: 21,
      laserSheets: 3,
      sheetSizeRc: '1200 × 800 mm (3 Sheets)',
      plywoodFitNote: 'Master laser layout uses 1200×800 mm (3 sheets); on standard 1000×500 mm plywood, re-nest across 4–5 sheets (all single parts ≤ 800 mm).',
      livery: 'Navy / White / Red Star Stripe (#1)'
    },
    files: {
      a4Html: './templates/liberty-a4.html',
      svg: './downloads/liberty-laser-1.svg',
      dxf: './downloads/liberty-sheet1.dxf',
      svgFilename: 'Liberty-F1-80cm-Laser-Sheet1.svg',
      dxfFilename: 'Liberty-F1-80cm-Laser-Sheet1.dxf',
      note: 'Prototype includes Laser Sheet 1/3 (Sponson & Side plates); full 37-page A4 1:1 print pack contains all 21 parts.'
    },
    hullParams: {
      id: 'liberty',
      type: 'tunnel',
      number: '1',
      cgFromStern: 0.60
    },
    parts: {
      hull: [
        { code: 'SPONSON_KIRI_LUNAS', name: 'Sponson Kiri — Lunas', dim: '800 mm', note: 'Port sponson keel spine', qty: 1 },
        { code: 'DINDING_SISI_KIRI', name: 'Dinding Sisi Kiri', dim: '800 mm', note: 'Port outer sponson wall', qty: 1 },
        { code: 'TAPAK_BAWAH_KIRI', name: 'Tapak Bawah Kiri', dim: '800 mm', note: 'Port sponson running pad', qty: 1 },
        { code: 'SPONSON_KANAN_LUNAS', name: 'Sponson Kanan — Lunas', dim: '800 mm', note: 'Starboard sponson keel spine', qty: 1 },
        { code: 'DINDING_SISI_KANAN', name: 'Dinding Sisi Kanan', dim: '800 mm', note: 'Starboard outer sponson wall', qty: 1 },
        { code: 'TAPAK_BAWAH_KANAN', name: 'Tapak Bawah Kanan', dim: '800 mm', note: 'Starboard sponson running pad', qty: 1 },
        { code: 'BUMBUNG_TEROWONG', name: 'Bumbung Terowong', dim: 'Tunnel roof', note: 'Center aerodynamic tunnel ceiling', qty: 1 },
        { code: 'DEK_UTAMA', name: 'Dek', dim: '800 × 300 mm', note: 'Top F1 tunnel deck skin', qty: 1 },
        { code: 'GADING_F1', name: 'Gading F1', dim: '218 × 112 mm', note: 'Forward bow bulkhead', qty: 1 },
        { code: 'GADING_F2', name: 'Gading F2', dim: '263 × 82 mm', note: 'Forward sponson bulkhead', qty: 1 },
        { code: 'GADING_F3', name: 'Gading F3', dim: '291 × 77 mm', note: 'Forward cockpit bulkhead', qty: 1 },
        { code: 'GADING_F4', name: 'Gading F4', dim: '300 × 77 mm', note: 'Midships main bulkhead', qty: 1 },
        { code: 'GADING_F5', name: 'Gading F5', dim: '291 × 77 mm', note: 'Aft cockpit bulkhead', qty: 1 },
        { code: 'GADING_F6', name: 'Gading F6', dim: '260 × 77 mm', note: 'Aft bay bulkhead', qty: 1 },
        { code: 'GADING_F7', name: 'Gading F7', dim: '213 × 87 mm', note: 'Stern frame bulkhead', qty: 1 },
        { code: 'TRANSOM', name: 'Transom', dim: '142 × 111 mm', note: 'Reinforced drive & rudder transom', qty: 1 }
      ],
      rc: [
        { code: 'KANOPI_KOKPIT', name: 'Kanopi Kokpit', dim: '176 × 48 mm', note: 'F1 streamlined cockpit cowling', qty: 1 },
        { code: 'PENUTUP_HATCH', name: 'Penutup Hatch', dim: '120 × 80 mm', note: 'Sealed center radio hatch', qty: 1 },
        { code: 'DULANG_BATERI', name: 'Dulang Bateri', dim: '150 × 70 mm', note: '4S 5000mAh LiPo tray', qty: 1 },
        { code: 'TAPAK_MOTOR', name: 'Tapak Motor', dim: '90 × 60 mm', note: '3674 brushless motor mount', qty: 1 },
        { code: 'SIRIP_KEMUDI', name: 'Sirip Kemudi', dim: '70 × 55 mm', note: 'High-speed racing rudder fin', qty: 1 }
      ],
      static: []
    },
    buildSteps: [
      {
        id: 'step-1',
        title: 'Print 37 A4 Templates or Laser Cut 3 Plywood Sheets',
        summary: 'Print all 37 A4 1:1 sheets (confirm the 100mm calibration bar) or laser cut the 21 parts from 4.0mm plywood across 3 sheets.',
        badge: '37 A4 Pages · 21 Parts'
      },
      {
        id: 'step-2',
        title: 'Jig & Glue Twin Sponson Keels + Bulkheads F1–F7',
        summary: 'Lock Left & Right Sponson Lunas with Gading F1–F7 and Transom on a dead-flat building board so both sponsons track straight.',
        badge: 'F1–F7 + Transom'
      },
      {
        id: 'step-3',
        title: 'Sheet Tunnel Roof, Running Pads & Sponson Sides',
        summary: 'Bond Bumbung Terowong, Tapak Bawah Kiri/Kanan, and Dinding Sisi Kiri/Kanan symmetrically with zero twist.',
        badge: 'Zero-Twist Tunnel'
      },
      {
        id: 'step-4',
        title: 'Install Battery Tray, Motor Plate, Deck & Cockpit Canopy',
        summary: 'Mount Dulang Bateri (150×70mm) & Tapak Motor (90×60mm), seal Dek, and align Penutup Hatch (120×80mm) & Kanopi Kokpit (176×48mm).',
        badge: 'Hatch & Canopy Fit'
      },
      {
        id: 'step-5',
        title: 'Epoxy Seal & Paint #1 Navy / Red Star Livery',
        summary: 'Waterproof internal seams and skin with epoxy resin, then finish in gloss Navy sponsons, White deck, Red star stripe & #1 decals.',
        badge: 'Navy / Red Star #1'
      },
      {
        id: 'step-6',
        title: 'Rig 3674 Brushless Drive & Verify CG (480mm)',
        summary: 'Install 3674 1900kV motor, 90A Waterproof ESC, 4S 5000mAh LiPo, 42mm 2-blade prop & Sirip Kemudi. Balance CG at 480mm from stern.',
        badge: 'CG 480mm · 4S 1900kV'
      }
    ]
  }
];

const BOAT_ID_ALIASES = {
  'perahu-payang': 'payang',
  'perahu-kolek-lincang': 'kolek-lincang',
  kolek: 'kolek-lincang',
  'liberty-f1': 'liberty',
  'liberty-f1-tunnel': 'liberty'
};

export function getBoatById(id) {
  const key = String(id || '').trim().toLowerCase();
  const resolved = BOAT_ID_ALIASES[key] || key;
  return BOATS.find((b) => b.id === resolved) || null;
}

export function getBoatParts(boat, mode) {
  const effectiveMode = boat.modes.includes(mode) ? mode : boat.defaultMode;
  const extra = effectiveMode === 'static' ? boat.parts.static : boat.parts.rc;
  const groups = [
    { title: 'Hull & Bulkhead Structure (4mm Plywood)', items: boat.parts.hull }
  ];
  if (extra.length > 0) {
    groups.push({
      title: effectiveMode === 'static' ? 'Static Display & Rigging Parts' : 'RC Hardware & Propulsion Mounts',
      items: extra
    });
  }
  const totalQty = groups.reduce((acc, g) => acc + g.items.reduce((s, p) => s + p.qty, 0), 0);
  return { groups, totalQty, mode: effectiveMode };
}
