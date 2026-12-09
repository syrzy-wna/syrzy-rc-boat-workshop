import { BOATS, getBoatById } from '../data/boats.js';
import { getDefaultDesignForBoat, getDefaultMotorSetupForBoat } from '../data/customise.js';
import { SHOP_PACKS } from '../data/shop.js';

const STORAGE_KEY = 'syrzy_workshop_state_v1';

const DEFAULT_STATE = {
  ownedPacks: ['kolek-single'],
  completedSteps: {
    'kolek-lincang': [],
    payang: [],
    liberty: []
  },
  checkedParts: {
    'kolek-lincang': [],
    payang: [],
    liberty: []
  },
  customDesigns: {},
  motorSetups: {},
  raceBestTimes: {}
};

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ownedPacks: Array.isArray(parsed.ownedPacks) ? parsed.ownedPacks : [...DEFAULT_STATE.ownedPacks],
      completedSteps: { ...DEFAULT_STATE.completedSteps, ...(parsed.completedSteps || {}) },
      checkedParts: { ...DEFAULT_STATE.checkedParts, ...(parsed.checkedParts || {}) },
      customDesigns: parsed.customDesigns && typeof parsed.customDesigns === 'object' ? parsed.customDesigns : {},
      motorSetups: parsed.motorSetups && typeof parsed.motorSetups === 'object' ? parsed.motorSetups : {},
      raceBestTimes: parsed.raceBestTimes && typeof parsed.raceBestTimes === 'object' ? parsed.raceBestTimes : {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues in restricted environments
  }
  listeners.forEach((fn) => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState() {
  return state;
}

export function isPackOwned(packId) {
  return state.ownedPacks.includes(packId);
}

export function isBoatUnlocked(boatId) {
  return SHOP_PACKS.some(
    (pack) => state.ownedPacks.includes(pack.id) && pack.unlocksBoatIds.includes(boatId)
  );
}

export function getUnlockPackForBoat(boatId) {
  return SHOP_PACKS.find((p) => p.id !== 'mega-39' && p.unlocksBoatIds.includes(boatId))
    || SHOP_PACKS.find((p) => p.unlocksBoatIds.includes(boatId))
    || SHOP_PACKS[0];
}

export function unlockPack(packId) {
  if (!state.ownedPacks.includes(packId)) {
    state = {
      ...state,
      ownedPacks: [...state.ownedPacks, packId]
    };
    persist();
    return true;
  }
  return false;
}

export function resetDemoLocks() {
  state = {
    ...state,
    ownedPacks: ['kolek-single']
  };
  persist();
}

export function lockAllDemo() {
  state = {
    ...state,
    ownedPacks: []
  };
  persist();
}

export function isStepDone(boatId, stepId) {
  const list = state.completedSteps[boatId] || [];
  return list.includes(stepId);
}

export function toggleStep(boatId, stepId) {
  const current = state.completedSteps[boatId] || [];
  const next = current.includes(stepId)
    ? current.filter((id) => id !== stepId)
    : [...current, stepId];
  state = {
    ...state,
    completedSteps: {
      ...state.completedSteps,
      [boatId]: next
    }
  };
  persist();
}

export function resetBoatSteps(boatId) {
  state = {
    ...state,
    completedSteps: {
      ...state.completedSteps,
      [boatId]: []
    }
  };
  persist();
}

export function isPartChecked(boatId, partCode) {
  const list = state.checkedParts[boatId] || [];
  return list.includes(partCode);
}

export function togglePart(boatId, partCode) {
  const current = state.checkedParts[boatId] || [];
  const next = current.includes(partCode)
    ? current.filter((c) => c !== partCode)
    : [...current, partCode];
  state = {
    ...state,
    checkedParts: {
      ...state.checkedParts,
      [boatId]: next
    }
  };
  persist();
}

export function getBoatProgress(boatId) {
  const boat = getBoatById(boatId);
  if (!boat) return { done: 0, total: 6, pct: 0 };
  const total = boat.buildSteps.length;
  const doneSet = new Set(state.completedSteps[boatId] || []);
  const done = boat.buildSteps.filter((s) => doneSet.has(s.id)).length;
  return {
    done,
    total,
    pct: total > 0 ? Math.round((done / total) * 100) : 0
  };
}

export function getOverallProgress() {
  let done = 0;
  let total = 0;
  let unlockedCount = 0;
  for (const boat of BOATS) {
    const p = getBoatProgress(boat.id);
    done += p.done;
    total += p.total;
    if (isBoatUnlocked(boat.id)) unlockedCount += 1;
  }
  return {
    done,
    total,
    pct: total > 0 ? Math.round((done / total) * 100) : 0,
    unlockedCount,
    totalBoats: BOATS.length
  };
}

// Customisation Studio persistence
export function getSavedDesign(boat) {
  const saved = state.customDesigns[boat.id];
  return saved ? { ...getDefaultDesignForBoat(boat), ...saved } : getDefaultDesignForBoat(boat);
}

export function saveBoatDesign(boatId, design) {
  state = {
    ...state,
    customDesigns: {
      ...state.customDesigns,
      [boatId]: { ...design }
    }
  };
  persist();
}

export function resetBoatDesign(boat) {
  const next = { ...state.customDesigns };
  delete next[boat.id];
  state = { ...state, customDesigns: next };
  persist();
  return getDefaultDesignForBoat(boat);
}

export function getSavedMotorSetup(boat) {
  const saved = state.motorSetups[boat.id];
  return saved ? { ...getDefaultMotorSetupForBoat(boat), ...saved } : getDefaultMotorSetupForBoat(boat);
}

export function saveMotorSetup(boatId, setup) {
  state = {
    ...state,
    motorSetups: {
      ...state.motorSetups,
      [boatId]: { ...setup }
    }
  };
  persist();
}

// Game Best Time persistence
export function getBestRaceTime(boatId) {
  const ms = state.raceBestTimes[boatId];
  return typeof ms === 'number' && ms > 0 ? ms : null;
}

export function recordRaceTime(boatId, timeMs) {
  const prev = getBestRaceTime(boatId);
  const isNewRecord = prev === null || timeMs < prev;
  if (isNewRecord) {
    state = {
      ...state,
      raceBestTimes: {
        ...state.raceBestTimes,
        [boatId]: Math.round(timeMs)
      }
    };
    persist();
  }
  return { bestMs: isNewRecord ? Math.round(timeMs) : prev, isNewRecord };
}
