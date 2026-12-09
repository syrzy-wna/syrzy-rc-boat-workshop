export const CAMPAIGN_CHAPTERS = [
  {
    id: 'ch1-dawn',
    chapterNum: 1,
    title: 'Pulau Duyong Dawn Trial',
    subtitle: 'Golden Sunrise · Qualifying Heat',
    timeOfDay: 'Sunrise',
    recommendedBoatId: 'kolek-lincang',
    storyIntro:
      'Fresh off Tukang Ayah Wan’s Pulau Duyong slipway! Outrun apprentice Zul in his Kolek Kilat across 3 laps to qualify for the Muara Cup.',
    epilogueWin:
      'Tukang Wan grins from the jetty: "Sharp hull lines and steady throttle! You carved the dawn current like a master — Jambatan Angkat awaits!"',
    epiloguePlace:
      'Tukang Wan nods: "Good water sense, but Zul held the inside apex. Tune your turn timing or boost out of the bends!"',
    radioLines: {
      start: 'Tukang Wan: "Sunrise at Pulau Duyong! Hold a clean line away from the timber logs."',
      drawbridge: 'Tukang Wan: "Passing the jetty straights — hit the turbo wakes!"',
      lead: 'Tukang Wan: "1st place! Stay smooth through the bend."',
      finalLap: 'Tukang Wan: "Final lap! Bring her past the Drawbridge!"'
    },
    sky: {
      topColor: 0x164e78,
      midColor: 0x3b8db8,
      horizonColor: 0xf7b267,
      sunColor: 0xffe6b3,
      sunDir: [0.58, 0.24, -0.78],
      cloudTint: 0xffe7c7,
      fogColor: 0x5c8aa6,
      fogDensity: 0.0028,
      hemiSky: 0xb7e4ff,
      hemiGround: 0x2c4f33,
      sunIntensity: 1.95
    },
    water: {
      deepColor: 0x094d5c,
      shallowColor: 0x158f98,
      skyColor: 0x6ec3de,
      sunColor: 0xffe4aa
    },
    obstacleCount: 10,
    boostPadCount: 3,
    rivals: [
      {
        id: 'rival-zul',
        name: 'Zul · Kolek Kilat',
        boatId: 'kolek-lincang',
        pace: 0.78,
        lateralOffset: 4.5,
        design: {
          preset: 'cengal',
          hullColor: '#4a230b',
          stripeColor: '#facc15',
          deckColor: '#8c4f1d',
          boatName: 'KILAT',
          boatNumber: '12',
          flag: 'terengganu'
        }
      }
    ]
  },
  {
    id: 'ch2-monsoon',
    chapterNum: 2,
    title: 'Jambatan Angkat Monsoon Sprint',
    subtitle: 'Amber Sunset · River Currents',
    timeOfDay: 'Sunset',
    recommendedBoatId: 'payang',
    storyIntro:
      'The monsoon current surges under Kuala Terengganu Drawbridge! Beat veteran Pak Mat (Payang Emas) and Zul through drifting logs and turbo currents.',
    epilogueWin:
      'Pak Mat tips his songkok at the pier: "That 80cm hull cut the sunset chop better than my Payang Emas! Ready for the F1 Finale!"',
    epiloguePlace:
      'Pak Mat calls over the radio: "Solid run, but the Drawbridge straights demand Boost! Chain every turbo pad on the river."',
    radioLines: {
      start: 'Tukang Wan: "Sunset swells are rising! Watch Pak Mat on the outside bend."',
      drawbridge: 'Tukang Wan: "Under Jambatan Angkat! Open up full throttle!"',
      lead: 'Tukang Wan: "You passed Pak Mat! Hold your lead cleanly."',
      finalLap: 'Tukang Wan: "Last lap under the sunset towers — give it everything!"'
    },
    sky: {
      topColor: 0x1c2b59,
      midColor: 0x5c4778,
      horizonColor: 0xf5924a,
      sunColor: 0xffcc7a,
      sunDir: [-0.62, 0.19, -0.76],
      cloudTint: 0xffcca3,
      fogColor: 0x594d6e,
      fogDensity: 0.0024,
      hemiSky: 0xffd2b3,
      hemiGround: 0x354d38,
      sunIntensity: 2.2
    },
    water: {
      deepColor: 0x0b435c,
      shallowColor: 0x157a8c,
      skyColor: 0x9e7d94,
      sunColor: 0xffc67d
    },
    obstacleCount: 14,
    boostPadCount: 4,
    rivals: [
      {
        id: 'rival-pakmat',
        name: 'Pak Mat · Payang Emas',
        boatId: 'payang',
        pace: 0.87,
        lateralOffset: -4.2,
        design: {
          preset: 'penambang',
          hullColor: '#166534',
          stripeColor: '#facc15',
          deckColor: '#fef3c7',
          boatName: 'EMAS',
          boatNumber: '88',
          flag: 'malaysia'
        }
      },
      {
        id: 'rival-zul',
        name: 'Zul · Kolek Kilat',
        boatId: 'kolek-lincang',
        pace: 0.81,
        lateralOffset: 4.8,
        design: {
          preset: 'cengal',
          hullColor: '#4a230b',
          stripeColor: '#facc15',
          deckColor: '#8c4f1d',
          boatName: 'KILAT',
          boatNumber: '12',
          flag: 'terengganu'
        }
      }
    ]
  },
  {
    id: 'ch3-finale',
    chapterNum: 3,
    title: 'F1 Amerika Grand Finale',
    subtitle: 'Twilight Harbor · SYRZY Cup',
    timeOfDay: 'Twilight',
    recommendedBoatId: 'liberty',
    storyIntro:
      'F1 Tunnel challenger Capt. Vance (#7) arrives at Muara Terengganu! Defend home waters under the lit Drawbridge towers to win the SYRZY Cup.',
    epilogueWin:
      'Capt. Vance salutes across the wake: "Unbelievable speed from a 4mm plywood build! The SYRZY Sungai Terengganu Cup is yours!"',
    epiloguePlace:
      'Tukang Wan radios in: "Capt. Vance’s #7 F1 Tunnel is blisteringly fast — hit every Boost pad and cut clean apexes to take 1st!"',
    radioLines: {
      start: 'Tukang Wan: "Twilight finals! Capt. Vance (#7) will push hard off the start!"',
      drawbridge: 'Tukang Wan: "Drawbridge lights blazing — use your Nitro Boost out of the turn!"',
      lead: 'Tukang Wan: "Leading the Grand Finale! Keep it off the logs!"',
      finalLap: 'Tukang Wan: "Final lap for the SYRZY Cup! Full speed to the Drawbridge!"'
    },
    sky: {
      topColor: 0x0b1938,
      midColor: 0x1d3f73,
      horizonColor: 0xe68452,
      sunColor: 0xffd591,
      sunDir: [0.45, 0.14, -0.88],
      cloudTint: 0x9db5e3,
      fogColor: 0x20375e,
      fogDensity: 0.0024,
      hemiSky: 0x8cc2ff,
      hemiGround: 0x243b42,
      sunIntensity: 1.95
    },
    water: {
      deepColor: 0x08344f,
      shallowColor: 0x126b85,
      skyColor: 0x5d8bc4,
      sunColor: 0xffd28c
    },
    obstacleCount: 16,
    boostPadCount: 5,
    rivals: [
      {
        id: 'rival-vance',
        name: 'Capt. Vance · Liberty #7',
        boatId: 'liberty',
        pace: 0.96,
        lateralOffset: -4.5,
        design: {
          preset: 'bmw-m',
          hullColor: '#111827',
          stripeColor: '#e11d2e',
          deckColor: '#f8fafc',
          boatName: 'VANCE',
          boatNumber: '7',
          flag: 'usa'
        }
      },
      {
        id: 'rival-pakmat',
        name: 'Pak Mat · Payang Emas',
        boatId: 'payang',
        pace: 0.88,
        lateralOffset: 4.5,
        design: {
          preset: 'penambang',
          hullColor: '#166534',
          stripeColor: '#facc15',
          deckColor: '#fef3c7',
          boatName: 'EMAS',
          boatNumber: '88',
          flag: 'malaysia'
        }
      },
      {
        id: 'rival-zul',
        name: 'Zul · Kolek Kilat',
        boatId: 'kolek-lincang',
        pace: 0.82,
        lateralOffset: 0.2,
        design: {
          preset: 'biru-laut',
          hullColor: '#0d3b66',
          stripeColor: '#38bdf8',
          deckColor: '#e2e8f0',
          boatName: 'KILAT',
          boatNumber: '12',
          flag: 'terengganu'
        }
      }
    ]
  }
];

export function getChapterById(id) {
  return CAMPAIGN_CHAPTERS.find((c) => c.id === id) || CAMPAIGN_CHAPTERS[0];
}
