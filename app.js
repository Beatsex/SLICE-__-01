(() => {
  'use strict';

  /* ==========================================================================
     1. CONSTANTS & PRESETS
     ========================================================================== */
  const SLOT_COLORS = ['#6D4AFF', '#1E6BFF', '#1F8A4C', '#E8451E'];
  const FX_TYPES = ['DELAY', 'REVERB', 'DISTORTION', 'OTT', 'FILTER', 'GLITCH', 'GRAINS', 'SHAPER'];
  const SCALES = {
    OCTAVES: [0, 12],
    FIFTHS: [0, 7, 12],
    SUS4: [0, 5, 7, 12],
    CHROMATIC: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    WHOLETONE: [0, 2, 4, 6, 8, 10, 12],
    MAJ: [0, 2, 4, 5, 7, 9, 11, 12],
    MIN: [0, 2, 3, 5, 7, 8, 10, 12],
    DORIAN: [0, 2, 3, 5, 7, 9, 10, 12],
    PHRYGIAN: [0, 1, 3, 5, 7, 8, 10, 12],
    LYDIAN: [0, 2, 4, 6, 7, 9, 11, 12],
    MIXOLYDIAN: [0, 2, 4, 5, 7, 9, 10, 12],
    LOCRIAN: [0, 1, 3, 5, 6, 8, 10, 12],
    HARMMIN: [0, 2, 3, 5, 7, 8, 11, 12],
    MELMIN: [0, 2, 3, 5, 7, 9, 11, 12],
    PHRYGDOM: [0, 1, 4, 5, 7, 8, 10, 12],
    HUNGMIN: [0, 2, 3, 6, 7, 8, 11, 12],
    DBLHARM: [0, 1, 4, 5, 7, 8, 11, 12],
    HIRAJOSHI: [0, 2, 3, 7, 8, 12],
    INSEN: [0, 1, 5, 7, 10, 12],
    DIMWH: [0, 2, 3, 5, 6, 8, 9, 11, 12],
    PENTATONIC: [0, 3, 5, 7, 10, 12],
    MAJPENT: [0, 2, 4, 7, 9, 12],
    BLUES: [0, 3, 5, 6, 7, 10, 12],
    MAJBLUES: [0, 2, 3, 4, 7, 9, 12],
    EGYPT: [0, 2, 5, 7, 10, 12],
    MIN7: [0, 3, 7, 10, 12],
    MAJ7: [0, 4, 7, 11, 12],
    DOM7: [0, 4, 7, 10, 12],
    MIN9: [0, 3, 7, 10, 14, 12],
    POWER: [0, 7, 12, 19]
  };
  const PITCH_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const MAJOR_PROFILE = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const MINOR_PROFILE = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

  const RHYTHM_TEMPLATES = {
    16: [
      { name: 'SLICE: 1-1-2-3-3-2',     type: 'SLICE',  spans: [3, 3, 2, 3, 3, 2],       groups: [0, 0, 1, 2, 2, 1] },
      { name: 'SLICE: 1-2-3-1-4-3',     type: 'SLICE',  spans: [4, 2, 2, 3, 3, 2],       groups: [0, 1, 2, 0, 3, 2] },
      { name: 'SLICE: 1-1-2-2-3-1-4-2', type: 'SLICE',  spans: [2, 2, 3, 1, 2, 2, 2, 2], groups: [0, 0, 1, 1, 2, 0, 3, 1] },
      { name: 'RHYTHM: SYNCOPATED',     type: 'RHYTHM', spans: [3, 2, 3, 2, 2, 2, 2],    groups: [0, 1, 2, 3, 4, 5, 6] },
      { name: 'RHYTHM: HALFTIME DROP',  type: 'RHYTHM', spans: [4, 4, 2, 2, 4],          groups: [0, 1, 2, 3, 4] },
      { name: 'RHYTHM: 1/8 ROLLER',     type: 'RHYTHM', spans: [2, 2, 2, 2, 2, 2, 2, 2], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'SLICE: 1-2-1-2-3-4',     type: 'SLICE',  spans: [3, 1, 3, 1, 4, 4],       groups: [0, 1, 0, 1, 2, 3] },
      { name: 'RHYTHM: TRAP HATS',      type: 'RHYTHM', spans: [1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 2], groups: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
      { name: 'RHYTHM: DNB ROLL',       type: 'RHYTHM', spans: [2, 1, 1, 2, 2, 1, 1, 2, 2, 2],  groups: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { name: 'RHYTHM: BROKEN 3-3-2',   type: 'RHYTHM', spans: [3, 3, 2, 3, 3, 2],               groups: [0, 1, 2, 3, 4, 5] },
      { name: 'SLICE: GHOST STUTTER',   type: 'SLICE',  spans: [1, 2, 1, 2, 1, 1, 2, 2, 4],      groups: [0, 1, 0, 2, 3, 2, 1, 3, 0] },
      { name: 'RHYTHM: SWING SYNC',     type: 'RHYTHM', spans: [2, 2, 3, 1, 2, 2, 4],            groups: [0, 1, 2, 3, 4, 5, 6] },
      { name: 'SLICE: CALL-RESPONSE',   type: 'SLICE',  spans: [4, 2, 2, 4, 2, 2],               groups: [0, 1, 2, 0, 1, 3] },
      { name: 'RHYTHM: BREAKBEAT 1/16', type: 'RHYTHM', spans: [2, 1, 1, 2, 1, 1, 2, 2, 1, 1, 1, 1], groups: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
      { name: 'RHYTHM: FOUR ON FLOOR', type: 'RHYTHM', spans: [4, 4, 4, 4], groups: [0, 1, 2, 3] },
      { name: 'RHYTHM: HALFTIME SKIP', type: 'RHYTHM', spans: [3, 5, 3, 5], groups: [0, 1, 2, 3] },
      { name: 'RHYTHM: DEMBOW', type: 'RHYTHM', spans: [3, 1, 2, 2, 3, 1, 2, 2], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: 3-2 CLAVE', type: 'RHYTHM', spans: [3, 3, 4, 2, 4], groups: [0, 1, 2, 3, 4] },
      { name: 'RHYTHM: RUMBA CLAVE', type: 'RHYTHM', spans: [3, 4, 2, 3, 4], groups: [0, 1, 2, 3, 4] },
      { name: 'RHYTHM: UK GARAGE', type: 'RHYTHM', spans: [3, 2, 3, 2, 2, 1, 3], groups: [0, 1, 2, 3, 4, 5, 6] },
      { name: 'RHYTHM: FOOTWORK 3-3-3', type: 'RHYTHM', spans: [3, 3, 3, 3, 2, 2], groups: [0, 1, 2, 3, 4, 5] },
      { name: 'RHYTHM: AMEN CHOP', type: 'RHYTHM', spans: [2, 1, 1, 2, 2, 2, 1, 1, 2, 2], groups: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { name: 'RHYTHM: STUTTER BUILD', type: 'RHYTHM', spans: [4, 4, 2, 2, 1, 1, 1, 1], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: ROLL-OUT', type: 'RHYTHM', spans: [2, 2, 2, 2, 2, 2, 2, 1, 1], groups: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
      { name: 'RHYTHM: DOTTED 1/8', type: 'RHYTHM', spans: [3, 3, 3, 3, 3, 1], groups: [0, 1, 2, 3, 4, 5] },
      { name: 'RHYTHM: MACHINE GUN', type: 'RHYTHM', spans: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], groups: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
      { name: 'RHYTHM: BOUNCE', type: 'RHYTHM', spans: [2, 1, 3, 2, 1, 3, 2, 2], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: SHUFFLE 1/8', type: 'RHYTHM', spans: [3, 1, 3, 1, 3, 1, 3, 1], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: DRILL SLIDE', type: 'RHYTHM', spans: [3, 3, 2, 1, 3, 2, 2], groups: [0, 1, 2, 3, 4, 5, 6] },
      { name: 'RHYTHM: LATE SNARE', type: 'RHYTHM', spans: [6, 2, 6, 2], groups: [0, 1, 2, 3] },
      { name: 'RHYTHM: PUSH & PULL', type: 'RHYTHM', spans: [1, 3, 1, 3, 1, 3, 1, 3], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: FLAM BEATS', type: 'RHYTHM', spans: [1, 1, 2, 4, 1, 1, 2, 4], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: DUB SPACE', type: 'RHYTHM', spans: [8, 4, 4], groups: [0, 1, 2] },
      { name: 'RHYTHM: GLITCH SCATTER', type: 'RHYTHM', spans: [1, 2, 1, 1, 3, 1, 2, 1, 1, 3], groups: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { name: 'RHYTHM: POLY 5-5-6', type: 'RHYTHM', spans: [5, 5, 6], groups: [0, 1, 2] },
      { name: 'RHYTHM: ODD 4-3-5-4', type: 'RHYTHM', spans: [4, 3, 5, 4], groups: [0, 1, 2, 3] },
      { name: 'RHYTHM: 3-3-3-3-4', type: 'RHYTHM', spans: [3, 3, 3, 3, 4], groups: [0, 1, 2, 3, 4] },
      { name: 'SLICE: A-B-A-C', type: 'SLICE', spans: [4, 4, 4, 4], groups: [0, 1, 0, 2] },
      { name: 'SLICE: AABB-AABC', type: 'SLICE', spans: [2, 2, 2, 2, 2, 2, 2, 2], groups: [0, 0, 1, 1, 0, 0, 2, 2] },
      { name: 'SLICE: PING-PONG', type: 'SLICE', spans: [2, 2, 2, 2, 2, 2, 2, 2], groups: [0, 1, 0, 1, 0, 1, 0, 1] },
      { name: 'SLICE: ROLL-OUT 4', type: 'SLICE', spans: [4, 4, 2, 2, 1, 1, 1, 1], groups: [0, 1, 2, 2, 3, 3, 3, 3] },
      { name: 'SLICE: 3-3-2 ECHO', type: 'SLICE', spans: [3, 3, 2, 3, 3, 2], groups: [0, 1, 2, 0, 1, 3] },
      { name: 'SLICE: STAIRS', type: 'SLICE', spans: [2, 2, 2, 2, 2, 2, 2, 2], groups: [0, 1, 2, 3, 0, 1, 2, 3] },
      { name: 'SLICE: QUESTION-ANSWER', type: 'SLICE', spans: [6, 2, 6, 2], groups: [0, 1, 0, 2] },
      { name: 'SLICE: ANCHOR + FILL', type: 'SLICE', spans: [8, 2, 2, 2, 2], groups: [0, 1, 2, 1, 3] },
      { name: 'SLICE: TRIPLET DANCE', type: 'SLICE', spans: [3, 3, 3, 3, 2, 2], groups: [0, 1, 0, 2, 3, 3] },
      { name: 'SLICE: MIRROR', type: 'SLICE', spans: [2, 2, 2, 2, 2, 2, 2, 2], groups: [0, 1, 2, 3, 3, 2, 1, 0] },
      { name: 'SLICE: STUTTER A-B', type: 'SLICE', spans: [1, 1, 1, 1, 4, 1, 1, 1, 1, 4], groups: [0, 0, 0, 0, 1, 2, 2, 2, 2, 3] },
      { name: 'SLICE: BIG-SMALL', type: 'SLICE', spans: [5, 1, 5, 1, 3, 1], groups: [0, 1, 0, 1, 2, 3] }
    ],
    8: [
      { name: 'SLICE: 1-1-2',       type: 'SLICE',  spans: [3, 3, 2],    groups: [0, 0, 1] },
      { name: 'RHYTHM: 1/8 CHOP',   type: 'RHYTHM', spans: [2, 2, 2, 2], groups: [0, 1, 2, 3] },
      { name: 'SLICE: 1-2-2',       type: 'SLICE',  spans: [4, 2, 2],    groups: [0, 1, 1] },
      { name: 'SLICE: 1-2-1',       type: 'SLICE',  spans: [2, 3, 3],    groups: [0, 1, 0] },
      { name: 'RHYTHM: GALLOP',      type: 'RHYTHM', spans: [3, 1, 2, 2],  groups: [0, 1, 2, 3] },
      { name: 'SLICE: 3-3-2',        type: 'SLICE',  spans: [3, 3, 2],     groups: [0, 1, 2] },
      { name: 'RHYTHM: HALF-PULSE',  type: 'RHYTHM', spans: [4, 2, 2],     groups: [0, 1, 2] },
      { name: 'RHYTHM: 1/16 RUN', type: 'RHYTHM', spans: [1, 1, 1, 1, 1, 1, 1, 1], groups: [0, 1, 2, 3, 4, 5, 6, 7] },
      { name: 'RHYTHM: PUSH 1-3-1-3', type: 'RHYTHM', spans: [1, 3, 1, 3], groups: [0, 1, 2, 3] },
      { name: 'RHYTHM: TRESILLO', type: 'RHYTHM', spans: [3, 3, 2], groups: [0, 1, 2] },
      { name: 'RHYTHM: SKIP 2-1-1-2-2', type: 'RHYTHM', spans: [2, 1, 1, 2, 2], groups: [0, 1, 2, 3, 4] },
      { name: 'RHYTHM: TRIPLET LIKE', type: 'RHYTHM', spans: [1, 1, 2, 1, 1, 2], groups: [0, 1, 2, 3, 4, 5] },
      { name: 'RHYTHM: HALF-BAR', type: 'RHYTHM', spans: [4, 4], groups: [0, 1] },
      { name: 'RHYTHM: LAST-CALL ROLL', type: 'RHYTHM', spans: [2, 2, 2, 1, 1], groups: [0, 1, 2, 3, 4] },
      { name: 'RHYTHM: 3-2-3', type: 'RHYTHM', spans: [3, 2, 3], groups: [0, 1, 2] },
      { name: 'SLICE: A-B-A-C', type: 'SLICE', spans: [2, 2, 2, 2], groups: [0, 1, 0, 2] },
      { name: 'SLICE: 1-1-2-2-2', type: 'SLICE', spans: [1, 1, 2, 2, 2], groups: [0, 0, 1, 2, 1] },
      { name: 'SLICE: 4-2-1-1', type: 'SLICE', spans: [4, 2, 1, 1], groups: [0, 1, 2, 2] },
      { name: 'SLICE: 1-2-1-2-2', type: 'SLICE', spans: [1, 2, 1, 2, 2], groups: [0, 1, 0, 2, 1] },
      { name: 'SLICE: STAIRS-8', type: 'SLICE', spans: [1, 1, 1, 1, 1, 1, 1, 1], groups: [0, 1, 2, 3, 0, 1, 2, 3] },
      { name: 'SLICE: DOWN-UP', type: 'SLICE', spans: [2, 2, 2, 2], groups: [0, 1, 1, 0] }
    ]
  };

  const PRESETS = [
    {
      name: 'HYPERCOLOR DROP', bpm: 140, len: 16, tpl: 0,
      spans: [3, 3, 2, 2, 2, 2, 2], groups: [0, 1, 2, 0, 3, 1, 2],
      gate: 0.90, nudge: 0.04, chance: 1.0, tight: 0.08, globalPitch: 0, metro: 'DUBSTEP',
      busSend: { bus1: 0.56, bus2: 0.70 },
      fxTweaks: { masterFilter: 0.94, masterRes: 0.20, masterDist: 0.18, b1GlitchProb: 0.24, b1GlitchMode: 'OCTAVE', b1DelayFb: 0.44, b2Shaper: 0.72 },
      map: [
        { slotIdx: 0, sliceIdx: 0 },
        { slotIdx: 1, sliceIdx: 0 },
        { slotIdx: 3, sliceIdx: 2 },
        { slotIdx: 0, sliceIdx: 4 }
      ],
      stepTweaks: [
        { bus: 'DRY', pitch: 0,  vol: 1.05, gate: 0.94 },
        { bus: 'B2',  pitch: 0,  vol: 0.92, gate: 0.92, pan: -0.25 },
        { bus: 'B1',  pitch: 7,  vol: 0.85, gate: 0.78, pan: 0.40 },
        { bus: 'DRY', pitch: 0,  vol: 1.00, gate: 0.86 },
        { bus: 'DRY', pitch: -2, vol: 0.95, gate: 0.88, reps: 2 },
        { bus: 'B2',  pitch: 12, vol: 0.84, gate: 0.82, pan: 0.35 },
        { bus: 'B1',  pitch: 5,  vol: 0.90, gate: 0.80, reps: 4, rev: true }
      ]
    },
    {
      name: 'FLUME GRANULAR', bpm: 146, len: 16, tpl: 3,
      spans: [3, 2, 3, 2, 2, 1, 3], groups: [0, 1, 2, 3, 1, 2, 0],
      gate: 0.86, nudge: 0.06, chance: 1.0, tight: 0.14, globalPitch: 0, metro: 'DUBSTEP',
      busSend: { bus1: 0.62, bus2: 0.82 },
      fxTweaks: { masterFilter: 0.88, masterRes: 0.26, masterDist: 0.14, b1GlitchProb: 0.30, b1GlitchMode: 'REVERSE', b1DelayFb: 0.56, b2Shaper: 0.84 },
      map: [
        { slotIdx: 1, sliceIdx: 0 },
        { slotIdx: 2, sliceIdx: 3 },
        { slotIdx: 0, sliceIdx: 2 },
        { slotIdx: 3, sliceIdx: 4 }
      ],
      stepTweaks: [
        { bus: 'B2',  pitch: 0,  vol: 1.00, gate: 0.96 },
        { bus: 'B1',  pitch: 0,  vol: 0.66, gate: 0.58, pan: -0.55 },
        { bus: 'DRY', pitch: 0,  vol: 0.96, gate: 0.84 },
        { bus: 'B2',  pitch: 7,  vol: 0.82, gate: 0.78, pan: 0.45 },
        { bus: 'B1',  pitch: 0,  vol: 0.70, gate: 0.62, reps: 2, pan: -0.40 },
        { bus: 'DRY', pitch: 3,  vol: 0.76, gate: 0.68 },
        { bus: 'B2',  pitch: 5,  vol: 0.94, gate: 0.94, rev: true }
      ]
    },
    {
      name: 'UKG VELVET', bpm: 132, len: 16, tpl: 2,
      spans: [3, 3, 2, 2, 1, 3, 2], groups: [0, 1, 2, 0, 3, 1, 2],
      gate: 0.66, nudge: 0.02, chance: 1.0, tight: 0.28, globalPitch: 0, metro: 'RHYTHM',
      busSend: { bus1: 0.46, bus2: 0.60 },
      fxTweaks: { masterFilter: 0.80, masterRes: 0.24, masterDist: 0.10, b1GlitchProb: 0.08, b1GlitchMode: 'STUTTER', b1DelayFb: 0.42, b2Shaper: 0.56 },
      map: [
        { slotIdx: 1, sliceIdx: 0 },
        { slotIdx: 1, sliceIdx: 2 },
        { slotIdx: 2, sliceIdx: 5 },
        { slotIdx: 3, sliceIdx: 1 }
      ],
      stepTweaks: [
        { bus: 'DRY', pitch: 0,  vol: 0.98, gate: 0.72 },
        { bus: 'B2',  pitch: 0,  vol: 0.88, gate: 0.64, pan: -0.30 },
        { bus: 'DRY', pitch: 0,  vol: 0.74, gate: 0.52, pan: 0.45 },
        { bus: 'B2',  pitch: 3,  vol: 0.92, gate: 0.68 },
        { bus: 'B1',  pitch: 12, vol: 0.72, gate: 0.56, pan: -0.45 },
        { bus: 'B2',  pitch: 7,  vol: 0.86, gate: 0.66, pan: 0.25 },
        { bus: 'B1',  pitch: 0,  vol: 0.78, gate: 0.58, reps: 2, rev: true }
      ]
    },
    {
      name: 'NEURO REESE ROLL', bpm: 174, len: 16, tpl: 3,
      spans: [2, 2, 2, 2, 3, 1, 2, 2], groups: [0, 1, 0, 2, 3, 1, 0, 2],
      gate: 0.88, nudge: 0.08, chance: 1.0, tight: 0.16, globalPitch: 0, metro: 'DNB',
      busSend: { bus1: 0.48, bus2: 0.36 },
      fxTweaks: { masterFilter: 0.96, masterRes: 0.32, masterDist: 0.34, b1GlitchProb: 0.22, b1GlitchMode: 'STUTTER', b1DelayFb: 0.38, b2Shaper: 0.28 },
      map: [
        { slotIdx: 0, sliceIdx: 0 },
        { slotIdx: 2, sliceIdx: 4 },
        { slotIdx: 2, sliceIdx: 12 },
        { slotIdx: 0, sliceIdx: 5 }
      ],
      stepTweaks: [
        { bus: 'DRY', pitch: 0,  vol: 1.08, gate: 0.94 },
        { bus: 'DRY', pitch: 0,  vol: 0.82, gate: 0.76, reps: 2 },
        { bus: 'DRY', pitch: 1,  vol: 1.00, gate: 0.86 },
        { bus: 'B1',  pitch: 0,  vol: 0.84, gate: 0.74, reps: 2, pan: -0.35 },
        { bus: 'DRY', pitch: 0,  vol: 1.06, gate: 0.96 },
        { bus: 'DRY', pitch: 0,  vol: 0.78, gate: 0.72, reps: 4 },
        { bus: 'B1',  pitch: -2, vol: 0.94, gate: 0.84, pan: 0.35 },
        { bus: 'B2',  pitch: 0,  vol: 0.88, gate: 0.88, reps: 2, rev: true }
      ]
    },
    {
      name: 'APHEX MICROGLITCH', bpm: 164, len: 16, tpl: 2,
      spans: [1, 1, 2, 1, 1, 2, 2, 1, 1, 2, 2],
      groups: [0, 1, 2, 0, 3, 1, 2, 0, 1, 3, 2],
      gate: 0.64, nudge: 0.14, chance: 0.96, tight: 0.34, globalPitch: 0, metro: 'DNB',
      busSend: { bus1: 0.68, bus2: 0.52 },
      fxTweaks: { masterFilter: 0.92, masterRes: 0.28, masterDist: 0.16, b1GlitchProb: 0.48, b1GlitchMode: 'REVERSE', b1DelayFb: 0.58, b2Shaper: 0.34 },
      map: [
        { slotIdx: 2, sliceIdx: 2 },
        { slotIdx: 2, sliceIdx: 7 },
        { slotIdx: 1, sliceIdx: 3 },
        { slotIdx: 3, sliceIdx: 5 }
      ],
      stepTweaks: [
        { bus: 'DRY', pitch: 0,  vol: 0.92, gate: 0.55, pan: -0.60 },
        { bus: 'B1',  pitch: 7,  vol: 0.75, gate: 0.50, reps: 2, pan: 0.60 },
        { bus: 'B2',  pitch: 12, vol: 0.88, gate: 0.82 },
        { bus: 'DRY', pitch: 0,  vol: 0.70, gate: 0.48, reps: 4, pan: -0.45 },
        { bus: 'B1',  pitch: -5, vol: 0.86, gate: 0.62, rev: true },
        { bus: 'DRY', pitch: 0,  vol: 0.90, gate: 0.58, pan: 0.55 },
        { bus: 'B2',  pitch: 5,  vol: 0.84, gate: 0.80 },
        { bus: 'B1',  pitch: 12, vol: 0.72, gate: 0.48, reps: 2, pan: -0.50 },
        { bus: 'DRY', pitch: 0,  vol: 0.76, gate: 0.50, pan: 0.50 },
        { bus: 'B1',  pitch: 3,  vol: 0.90, gate: 0.74, reps: 4 },
        { bus: 'B2',  pitch: 0,  vol: 0.86, gate: 0.86, rev: true }
      ]
    },
    {
      name: 'WAREHOUSE ACID', bpm: 136, len: 16, tpl: 5,
      spans: [2, 2, 2, 2, 2, 2, 2, 2],
      groups: [0, 1, 0, 2, 0, 3, 0, 1],
      gate: 0.56, nudge: 0.02, chance: 1.0, tight: 0.36, globalPitch: 0, metro: 'KICK',
      busSend: { bus1: 0.74, bus2: 0.48 },
      fxTweaks: { masterFilter: 0.62, masterRes: 0.52, masterDist: 0.28, b1GlitchProb: 0.14, b1GlitchMode: 'DROP', b1DelayFb: 0.62, b2Shaper: 0.82 },
      map: [
        { slotIdx: 0, sliceIdx: 0 },
        { slotIdx: 2, sliceIdx: 5 },
        { slotIdx: 3, sliceIdx: 0 },
        { slotIdx: 0, sliceIdx: 4 }
      ],
      stepTweaks: [
        { bus: 'DRY', pitch: 0,   vol: 1.05, gate: 0.62 },
        { bus: 'B1',  pitch: 0,   vol: 0.72, gate: 0.46, pan: -0.50 },
        { bus: 'DRY', pitch: -12, vol: 0.96, gate: 0.56 },
        { bus: 'B1',  pitch: 3,   vol: 0.84, gate: 0.52, pan: 0.50 },
        { bus: 'DRY', pitch: 0,   vol: 1.04, gate: 0.62 },
        { bus: 'B2',  pitch: 0,   vol: 0.94, gate: 0.68 },
        { bus: 'DRY', pitch: -2,  vol: 0.96, gate: 0.54 },
        { bus: 'B1',  pitch: 0,   vol: 0.80, gate: 0.50, reps: 2, rev: true }
      ]
    },
    {
      name: 'LIQUID CHORDS', bpm: 170, len: 16, tpl: 0,
      spans: [4, 2, 2, 3, 3, 2], groups: [0, 1, 2, 3, 0, 2],
      gate: 0.96, nudge: 0.0, chance: 1.0, tight: 0.04, globalPitch: 0, metro: 'DNB',
      busSend: { bus1: 0.48, bus2: 0.86 },
      fxTweaks: { masterFilter: 0.86, masterRes: 0.18, masterDist: 0.08, b1GlitchProb: 0.0, b1GlitchMode: 'STUTTER', b1DelayFb: 0.52, b2Shaper: 0.46 },
      map: [
        { slotIdx: 1, sliceIdx: 0 },
        { slotIdx: 0, sliceIdx: 0 },
        { slotIdx: 3, sliceIdx: 2 },
        { slotIdx: 1, sliceIdx: 4 }
      ],
      stepTweaks: [
        { bus: 'B2',  pitch: 0,  vol: 0.96, gate: 0.98 },
        { bus: 'DRY', pitch: 0,  vol: 0.88, gate: 0.90 },
        { bus: 'B1',  pitch: 7,  vol: 0.72, gate: 0.82, pan: -0.45 },
        { bus: 'B2',  pitch: 0,  vol: 0.94, gate: 0.96 },
        { bus: 'B2',  pitch: 3,  vol: 0.90, gate: 0.94, pan: 0.30 },
        { bus: 'B1',  pitch: 12, vol: 0.74, gate: 0.84, pan: 0.45 }
      ]
    },
    {
      name: 'LOFI DUSTY TAPE', bpm: 88, len: 16, tpl: 4,
      spans: [3, 2, 3, 2, 2, 4], groups: [0, 1, 2, 1, 3, 0],
      gate: 0.90, nudge: 0.02, chance: 1.0, tight: 0.12, globalPitch: -2, metro: 'RHYTHM',
      busSend: { bus1: 0.36, bus2: 0.54 },
      fxTweaks: { masterFilter: 0.58, masterRes: 0.22, masterDist: 0.20, b1GlitchProb: 0.0, b1GlitchMode: 'STUTTER', b1DelayFb: 0.36, b2Shaper: 0.18 },
      map: [
        { slotIdx: 1, sliceIdx: 0 },
        { slotIdx: 2, sliceIdx: 3 },
        { slotIdx: 1, sliceIdx: 2 },
        { slotIdx: 0, sliceIdx: 0 }
      ],
      stepTweaks: [
        { bus: 'B2',  pitch: 0,  vol: 0.96, gate: 0.96 },
        { bus: 'DRY', pitch: 0,  vol: 0.68, gate: 0.60, pan: -0.30 },
        { bus: 'B2',  pitch: 0,  vol: 0.92, gate: 0.92, pan: 0.20 },
        { bus: 'DRY', pitch: 0,  vol: 0.64, gate: 0.56, pan: 0.35 },
        { bus: 'DRY', pitch: -5, vol: 0.94, gate: 0.88 },
        { bus: 'B2',  pitch: 0,  vol: 0.90, gate: 0.96, rev: true }
      ]
    },
    {
      name: 'HALFTIME SLUGGER', bpm: 142, len: 16, tpl: 4,
      spans: [4, 2, 2, 3, 1, 4], groups: [0, 1, 2, 0, 1, 3],
      gate: 0.84, nudge: 0.06, chance: 1.0, tight: 0.20, globalPitch: 0, metro: 'DUBSTEP',
      busSend: { bus1: 0.64, bus2: 0.44 },
      fxTweaks: { masterFilter: 0.84, masterRes: 0.28, masterDist: 0.26, b1GlitchProb: 0.20, b1GlitchMode: 'DROP', b1DelayFb: 0.54, b2Shaper: 0.40 },
      map: [
        { slotIdx: 0, sliceIdx: 0 },
        { slotIdx: 2, sliceIdx: 6 },
        { slotIdx: 3, sliceIdx: 3 },
        { slotIdx: 0, sliceIdx: 4 }
      ],
      stepTweaks: [
        { bus: 'DRY', pitch: 0,  vol: 1.08, gate: 0.94 },
        { bus: 'B1',  pitch: 0,  vol: 0.76, gate: 0.58, pan: -0.55 },
        { bus: 'B2',  pitch: 3,  vol: 0.82, gate: 0.72, pan: 0.55 },
        { bus: 'DRY', pitch: -5, vol: 1.04, gate: 0.88 },
        { bus: 'B1',  pitch: 0,  vol: 0.74, gate: 0.56, reps: 2 },
        { bus: 'DRY', pitch: 0,  vol: 1.00, gate: 0.92, rev: true }
      ]
    },
    {
      name: 'SHIMMER ARPEGGIO', bpm: 126, len: 16, tpl: 5,
      spans: [2, 2, 2, 2, 2, 2, 2, 2],
      groups: [0, 1, 2, 1, 0, 3, 2, 1],
      gate: 0.82, nudge: 0.0, chance: 1.0, tight: 0.16, globalPitch: 0, metro: 'KICK',
      busSend: { bus1: 0.58, bus2: 0.84 },
      fxTweaks: { masterFilter: 0.84, masterRes: 0.22, masterDist: 0.10, b1GlitchProb: 0.0, b1GlitchMode: 'STUTTER', b1DelayFb: 0.50, b2Shaper: 0.78 },
      map: [
        { slotIdx: 1, sliceIdx: 0 },
        { slotIdx: 3, sliceIdx: 0 },
        { slotIdx: 1, sliceIdx: 2 },
        { slotIdx: 3, sliceIdx: 4 }
      ],
      stepTweaks: [
        { bus: 'B2', pitch: 0,  vol: 0.94, gate: 0.86 },
        { bus: 'B1', pitch: 3,  vol: 0.78, gate: 0.74, pan: -0.45 },
        { bus: 'B2', pitch: 5,  vol: 0.88, gate: 0.84, pan: 0.30 },
        { bus: 'B1', pitch: 7,  vol: 0.80, gate: 0.74, pan: 0.45 },
        { bus: 'B2', pitch: 10, vol: 0.92, gate: 0.86 },
        { bus: 'B1', pitch: 7,  vol: 0.78, gate: 0.74, pan: -0.45 },
        { bus: 'B2', pitch: 5,  vol: 0.88, gate: 0.84, pan: 0.30 },
        { bus: 'B1', pitch: 3,  vol: 0.82, gate: 0.76, reps: 2, pan: 0.45 }
      ]
    }
  ];

  /* ==========================================================================
     2. APPLICATION STATE
     ========================================================================== */
  const state = {
    playing: false,
    bpm: 140,
    presetIdx: 0,
    patternIdx: 0,
    patternLen: 16,
    lenLocked: false,
    metro: 'OFF',
    activeView: 'ALL',
    selectedSlot: 0,
    slicerZoom: 1.0,
    slicerScroll: 0.0,
    hoveredMarker: -1,
    activeFxBus: 'bus1',
    currentStep: -1,
    scale: 'PENTATONIC',
    bipolarPitch: true,
    swing: 50,
    humanize: 0,
    activeBank: 'A',
    chainAB: false,
    banks: { A: null, B: null },
    userPresets: [],
    perfActive: 0,
    macros: {
      gate: 0.90,
      nudge: 0.08,
      chance: 1.0,
      tight: 0.08,
      randPitch: 0.0,
      globalPitch: 0
    },
    busSend: { bus1: 0.58, bus2: 0.62 },
    slots: [
      { name: 'COLOR_BASS_STABS.wav', bpm: 140, key: 'F MIN',  root: 5, isMinor: true,  isTonal: true,  conf: 94, shift: 0, muted: false, stretch: true, mode: 'GRID',      sens: 35, buffer: null, revBuffer: null, slices: [] },
      { name: 'PIANO_CHORDS_FM9.wav', bpm: 140, key: 'G# MAJ', root: 8, isMinor: false, isTonal: true,  conf: 92, shift: 0, muted: false, stretch: true, mode: 'FIXED',     sens: 30, buffer: null, revBuffer: null, slices: [] },
      { name: 'FOLEY_PERC_MODAL.wav', bpm: 140, key: 'ATONAL', root: 0, isMinor: false, isTonal: false, conf: 0,  shift: 0, muted: false, stretch: true, mode: 'TRANSIENT', sens: 58, buffer: null, revBuffer: null, slices: [] },
      { name: 'COMPLEXTRO_CHOPS.wav', bpm: 140, key: 'D MIN',  root: 2, isMinor: true,  isTonal: true,  conf: 89, shift: 3, muted: false, stretch: true, mode: 'GRID',      sens: 35, buffer: null, revBuffer: null, slices: [] }
    ],
    groupMap: [],
    steps: [],
    dragTendon: false,
    glitchTimerMs: 0,
    fx: {
      bus1: [
        { type: 'DELAY',      bypassed: false, p1: 0.38, p2: 0.44, mode: 'PINGPONG' },
        { type: 'GLITCH',     bypassed: false, p1: 0.22, p2: 0.35, mode: 'STUTTER' },
        { type: 'FILTER',     bypassed: true,  p1: 0.65, p2: 0.35, mode: 'BP' },
        { type: 'SHAPER',     bypassed: true,  p1: 0.35, p2: 0.50, mode: '1/4' }
      ],
      bus2: [
        { type: 'REVERB',     bypassed: false, p1: 0.62, p2: 0.52, mode: 'SHIMMER' },
        { type: 'OTT',        bypassed: false, p1: 0.55, p2: 0.50, mode: 'PUNCH' },
        { type: 'SHAPER',     bypassed: false, p1: 0.68, p2: 0.50, mode: '1/4' },
        { type: 'FILTER',     bypassed: false, p1: 0.72, p2: 0.32, mode: 'LP' }
      ],
      master: [
        { type: 'OTT',        bypassed: false, p1: 0.36, p2: 0.50, mode: 'PUNCH' },
        { type: 'FILTER',     bypassed: false, p1: 0.92, p2: 0.22, mode: 'LP' },
        { type: 'DISTORTION', bypassed: false, p1: 0.14, p2: 0.35, mode: 'AD2' },
        { type: 'SHAPER',     bypassed: true,  p1: 0.32, p2: 0.50, mode: '1/4' }
      ]
    },
    midiMap: [],
    undoStack: [],
    redoStack: []
  };

  // Cached last rendered WAV blob URL for DAW drag-out
  let cachedExportWav = { url: null, filename: 'SLICE01_LOOP.wav' };

  /* ==========================================================================
     3. UNDO / REDO, 1-CLICK PRESET SHARING & TOAST
     ========================================================================== */
  function escapeHtml(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function tick(ms = 8) { try { if (navigator.vibrate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate(ms); } catch (_) {} }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function snapshotSequencer() {
    return JSON.stringify({
      patternLen: state.patternLen,
      groupMap: state.groupMap,
      steps: state.steps,
      bpm: state.bpm,
      metro: state.metro,
      swing: state.swing,
      humanize: state.humanize,
      macros: state.macros,
      busSend: state.busSend,
      fx: state.fx,
      presetIdx: state.presetIdx,
      presetName: document.getElementById('preset-text')?.textContent || ''
    });
  }

  function pushUndo() {
    state.undoStack.push(snapshotSequencer());
    if (state.undoStack.length > 40) state.undoStack.shift();
    state.redoStack = [];
    updateUndoButtons();
  }

  function restoreSnapshot(json) {
    const data = JSON.parse(json);
    state.patternLen = data.patternLen;
    state.groupMap = data.groupMap;
    state.steps = data.steps;
    if (data.bpm !== undefined) {
      state.bpm = data.bpm;
      state.metro = data.metro;
      state.swing = data.swing;
      state.humanize = data.humanize;
      Object.assign(state.macros, data.macros);
      Object.assign(state.busSend, data.busSend);
      state.fx = data.fx;
      state.presetIdx = data.presetIdx;
      document.getElementById('preset-text').textContent = data.presetName;
    }
    state.banks[state.activeBank] = captureBankState();
    syncGlobalUi();
    clearStretchCache();
    renderMacros();
    renderFxRack();
    renderPatternSelect();
    renderSequencer();
  }

  function syncGlobalUi() {
    document.getElementById('btn-len').textContent = `${state.patternLen} STP`;
    document.getElementById('bpm-val').textContent = state.bpm;
    document.getElementById('sel-metro').value = state.metro;
    document.getElementById('swing-slider').value = state.swing;
    document.getElementById('swing-val').textContent = `${state.swing}%`;
    document.getElementById('hum-slider').value = state.humanize;
    document.getElementById('hum-val').textContent = `${state.humanize}%`;
    document.getElementById('bus1-send').value = Math.round(state.busSend.bus1 * 100);
    document.getElementById('bus2-send').value = Math.round(state.busSend.bus2 * 100);
    if (nodes) {
      nodes.bus1Send.gain.value = state.busSend.bus1;
      nodes.bus2Send.gain.value = state.busSend.bus2;
    }
    updateFooterStatus();
    syncFxParamsToAudio();
  }

  function updateUndoButtons() {
    document.getElementById('btn-undo').disabled = state.undoStack.length === 0;
    document.getElementById('btn-redo').disabled = state.redoStack.length === 0;
  }

  /* ==========================================================================
     3b. PRESET PAYLOAD — SANITIZE / BUILD / EXPORT / IMPORT / SHARE LINK
     ========================================================================== */
  const PRESET_FORMAT = 'slice01-preset';
  const BANK_FORMAT = 'slice01-bank';
  const BUS_IDS = ['DRY', 'B1', 'B2'];
  const SLICE_MODES = ['TRANSIENT', 'RMS', 'FIXED', 'GRID'];

  const clampNum = (v, lo, hi, d) => {
    const x = Number(v);
    return Number.isFinite(x) ? Math.max(lo, Math.min(hi, x)) : d;
  };
  const cloneJson = (o) => JSON.parse(JSON.stringify(o));

  function cleanName(n, fallback) {
    const txt = String(n ?? '').split('').filter(ch => ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) !== 127).join('').trim().toUpperCase().slice(0, 22);
    return txt || fallback;
  }

  function sanitizeStep(s) {
    s = s && typeof s === 'object' ? s : {};
    return {
      startTick: 0,
      span: Math.round(clampNum(s.span, 1, 16, 1)),
      groupId: Math.floor(clampNum(s.groupId, 0, 63, 0)),
      isLocked: !!s.isLocked,
      isEmpty: !!s.isEmpty,
      gate: clampNum(s.gate, 0.1, 1, 0.86),
      fadeIn: clampNum(s.fadeIn, 0, 0.85, 0.04),
      fadeOut: clampNum(s.fadeOut, 0, 0.85, 0.08),
      vol: clampNum(s.vol, 0.05, 1.2, 0.9),
      reps: [1, 2, 4].includes(Number(s.reps)) ? Number(s.reps) : 1,
      pitch: Math.round(clampNum(s.pitch, -12, 12, 0)),
      rev: !!s.rev,
      pan: clampNum(s.pan, -1, 1, 0),
      bus: BUS_IDS.includes(s.bus) ? s.bus : 'DRY'
    };
  }

  function sanitizeRef(m) {
    m = m && typeof m === 'object' ? m : {};
    return {
      slotIdx: Math.floor(clampNum(m.slotIdx, 0, 3, 0)),
      sliceIdx: Math.floor(clampNum(m.sliceIdx, 0, 255, 0))
    };
  }

  function sanitizeBank(b, lenHint) {
    if (!b || typeof b !== 'object' || !Array.isArray(b.steps) || !b.steps.length) return null;
    const steps = b.steps.slice(0, 32).map(sanitizeStep);
    let t = 0;
    steps.forEach(st => { st.startTick = t; t += st.span; });
    const groupMap = (Array.isArray(b.groupMap) ? b.groupMap.slice(0, 64) : []).map(sanitizeRef);
    const maxG = steps.reduce((m, st) => Math.max(m, st.groupId), 0);
    while (groupMap.length <= maxG) groupMap.push({ slotIdx: groupMap.length % 4, sliceIdx: groupMap.length % 8 });
    const len = Number(b.patternLen ?? b.len ?? lenHint) === 8 ? 8 : 16;
    return { patternLen: len, groupMap, steps };
  }

  function sanitizeMacros(m) {
    const out = {};
    MACRO_DEFS.forEach(d => {
      let v = clampNum(m && m[d.key], d.min, d.max, state.macros[d.key]);
      if (d.key === 'globalPitch') v = Math.round(v);
      out[d.key] = v;
    });
    return out;
  }

  function sanitizeFx(fx) {
    if (!fx || typeof fx !== 'object') return null;
    const out = {};
    ['bus1', 'bus2', 'master'].forEach(bus => {
      const arr = Array.isArray(fx[bus]) && fx[bus].length === 4 ? fx[bus] : null;
      if (!arr) { out[bus] = cloneJson(state.fx[bus]); return; }
      out[bus] = arr.map(it => {
        it = it && typeof it === 'object' ? it : {};
        const type = FX_TYPES.includes(it.type) ? it.type : 'DELAY';
        const modes = FX_MODES[type] || ['STD'];
        return {
          type,
          bypassed: !!it.bypassed,
          p1: clampNum(it.p1, 0, 1, 0.5),
          p2: clampNum(it.p2, 0, 1, 0.5),
          mode: modes.includes(it.mode) ? it.mode : modes[0]
        };
      });
    });
    return out;
  }

  function sanitizeSlots(arr) {
    const out = [];
    for (let i = 0; i < 4; i++) {
      const s = arr[i] && typeof arr[i] === 'object' ? arr[i] : {};
      const bufLen = Math.floor(clampNum(s.bufLen, 0, 1e9, 0));
      let slices = null;
      if (bufLen > 0 && Array.isArray(s.slices) && s.slices.length >= 1 && s.slices.length <= 128) {
        const ok = s.slices.every(x => Array.isArray(x) && x.length === 2 && Number.isInteger(x[0]) && Number.isInteger(x[1]) && x[0] >= 0 && x[1] > x[0] && x[1] <= bufLen);
        if (ok) slices = s.slices.map(x => [x[0], x[1]]);
      }
      out.push({
        mode: SLICE_MODES.includes(s.mode) ? s.mode : state.slots[i].mode,
        sens: Math.round(clampNum(s.sens, 1, 100, state.slots[i].sens)),
        stretch: s.stretch === undefined ? state.slots[i].stretch : !!s.stretch,
        muted: !!s.muted,
        bufLen,
        slices
      });
    }
    return out;
  }

  // Turns ANY incoming preset (old user preset, v2 share link, imported JSON) into one clean v3 payload.
  function sanitizePreset(raw) {
    if (!raw || typeof raw !== 'object') throw new Error('not a preset');
    const lenHint = Number(raw.len) === 8 ? 8 : 16;
    let A = null, B = null;
    if (raw.banks && typeof raw.banks === 'object') {
      A = sanitizeBank(raw.banks.A, lenHint);
      B = sanitizeBank(raw.banks.B, lenHint);
    }
    if (!A) A = sanitizeBank(raw, lenHint);
    if (!A && B) { A = B; B = null; }
    if (!A) throw new Error('preset has no steps');
    const active = raw.activeBank === 'B' && B ? 'B' : 'A';
    const act = active === 'B' ? B : A;
    return {
      format: PRESET_FORMAT,
      v: 3,
      name: cleanName(raw.name, 'IMPORTED'),
      bpm: Math.round(clampNum(raw.bpm, 80, 180, 140)),
      len: act.patternLen,
      swing: Math.round(clampNum(raw.swing, 50, 72, 50)),
      humanize: Math.round(clampNum(raw.humanize, 0, 100, 0)),
      scale: SCALES[raw.scale] ? raw.scale : 'PENTATONIC',
      bi: raw.bi === undefined ? true : !!raw.bi,
      patternIdx: Math.floor(clampNum(raw.patternIdx, 0, 255, 0)),
      macros: sanitizeMacros(raw.macros),
      busSend: {
        bus1: clampNum(raw.busSend && raw.busSend.bus1, 0, 1, 0.58),
        bus2: clampNum(raw.busSend && raw.busSend.bus2, 0, 1, 0.62)
      },
      fx: sanitizeFx(raw.fx),
      groupMap: act.groupMap,
      steps: act.steps,
      banks: { A, B },
      activeBank: active,
      chainAB: !!raw.chainAB && !!B,
      slots: Array.isArray(raw.slots) ? sanitizeSlots(raw.slots) : null
    };
  }

  // Full snapshot of the current groove: pattern banks, FX, macros, groove, slice setup.
  // (Metronome is deliberately NOT part of a preset; audio samples are not embedded.)
  function buildPresetPayload(name) {
    const act = captureBankState();
    const A = state.activeBank === 'A' ? act : state.banks.A;
    const B = state.activeBank === 'B' ? act : state.banks.B;
    return sanitizePreset({
      name,
      bpm: state.bpm,
      len: state.patternLen,
      swing: state.swing,
      humanize: state.humanize,
      scale: state.scale,
      bi: state.bipolarPitch,
      patternIdx: state.patternIdx,
      macros: state.macros,
      busSend: state.busSend,
      fx: state.fx,
      groupMap: act.groupMap,
      steps: act.steps,
      banks: { A: A || act, B: B || null },
      activeBank: state.activeBank,
      chainAB: state.chainAB,
      slots: state.slots.map(sl => ({
        mode: sl.mode, sens: sl.sens, stretch: sl.stretch, muted: sl.muted,
        bufLen: sl.buffer ? sl.buffer.length : 0,
        slices: sl.slices.map(x => [x.start, x.end])
      }))
    });
  }

  function applySavedSlices(idx) {
    const slot = state.slots[idx], sv = slot.savedSlices;
    if (!sv || !slot.buffer) return;
    if (sv.len === slot.buffer.length) {
      slot.slices = sv.slices.map(([a, b]) => ({ start: a, end: b }));
      if (idx === state.selectedSlot) document.getElementById('slice-count-badge').textContent = `${slot.slices.length} SLICES`;
    }
    slot.savedSlices = null;
  }

  function applySlotSettings(slots) {
    slots.forEach((cs, i) => {
      const slot = state.slots[i];
      slot.mode = cs.mode; slot.sens = cs.sens; slot.stretch = cs.stretch; slot.muted = cs.muted;
      slot.savedSlices = cs.slices ? { len: cs.bufLen, slices: cs.slices } : null;
      if (slot.buffer) { computeSlices(i); applySavedSlices(i); }
    });
    clearStretchCache();
    renderSlots();
  }

  // Applies a CLEAN payload (from sanitizePreset) to the live state. UI refresh is done by loadPreset().
  function applyCleanPreset(c) {
    state.bpm = c.bpm;
    state.swing = c.swing;
    state.humanize = c.humanize;
    Object.assign(state.macros, c.macros);
    state.busSend.bus1 = c.busSend.bus1;
    state.busSend.bus2 = c.busSend.bus2;
    if (c.fx) state.fx = cloneJson(c.fx);
    state.scale = c.scale;
    state.bipolarPitch = c.bi;
    document.getElementById('sel-scale').value = c.scale;
    const biBtn = document.getElementById('btn-bipolar');
    biBtn.textContent = c.bi ? '±BI' : '+UP';
    biBtn.classList.toggle('active', c.bi);
    state.banks = { A: cloneJson(c.banks.A), B: c.banks.B ? cloneJson(c.banks.B) : null };
    state.activeBank = c.activeBank;
    state.chainAB = c.chainAB;
    const act = state.banks[state.activeBank];
    state.patternLen = act.patternLen;
    state.groupMap = cloneJson(act.groupMap);
    state.steps = cloneJson(act.steps);
    state.patternIdx = c.patternIdx;
    if (c.slots) applySlotSettings(c.slots);
  }

  /* ---- download / clipboard helpers ---- */
  function safeFileName(str, fallback) {
    const t = String(str || '').replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+|_+$/g, '');
    return (t || fallback).slice(0, 60);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px;opacity:0;user-select:text;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) { return false; }
  }

  /* ---- JSON export / import ---- */
  function currentPresetLabel() {
    return (document.getElementById('preset-text').textContent || 'PRESET').trim();
  }

  function exportCurrentPresetJson() {
    const payload = buildPresetPayload(currentPresetLabel());
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }),
      `${safeFileName(payload.name, 'PRESET')}.slice01.json`);
    toast(`PRESET EXPORTED: ${payload.name}`);
  }

  function exportUserBankJson() {
    const presets = [];
    state.userPresets.forEach(pr => { try { presets.push(sanitizePreset(pr)); } catch (_) {} });
    if (!presets.length) return toast('NO USER PRESETS TO EXPORT — SAVE ONE FIRST');
    downloadBlob(new Blob([JSON.stringify({ format: BANK_FORMAT, v: 3, presets }, null, 2)], { type: 'application/json' }),
      `SLICE01_USER_BANK_${presets.length}.slice01.json`);
    toast(`EXPORTED ${presets.length} USER PRESET${presets.length > 1 ? 'S' : ''}`);
  }

  async function importPresetFiles(files) {
    let added = 0;
    for (const f of files.slice(0, 8)) {
      if (f.size > 2e6) { toast(`SKIPPED ${f.name}: FILE TOO LARGE`); continue; }
      try {
        const raw = JSON.parse(await f.text());
        const list = (raw && raw.format === BANK_FORMAT && Array.isArray(raw.presets)) ? raw.presets.slice(0, 64) : [raw];
        for (const r of list) {
          try { const c = sanitizePreset(r); c.isUser = true; state.userPresets.push(c); added++; } catch (_) {}
        }
      } catch (_) {}
    }
    if (!added) return toast('NO VALID SLICE // 01 PRESET FOUND IN FILE');
    persistUserPresets();
    loadPreset(getAllPresets().length - added, true);
    toast(`IMPORTED ${added} PRESET${added > 1 ? 'S' : ''}`);
  }

  /* ---- compressed share link (#p=…), legacy #preset=… still readable ---- */
  function bytesToB64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64UrlToBytes(str) {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function streamBytes(bytes, transform, cap = 4e6) {
    const reader = new Blob([bytes]).stream().pipeThrough(transform).getReader();
    const chunks = [];
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > cap) { reader.cancel(); throw new Error('payload too large'); }
      chunks.push(value);
    }
    const out = new Uint8Array(total);
    let o = 0;
    for (const c of chunks) { out.set(c, o); o += c.length; }
    return out;
  }

  async function encodeSharePayload(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    if (typeof CompressionStream !== 'undefined') {
      try { return 'z.' + bytesToB64Url(await streamBytes(bytes, new CompressionStream('deflate-raw'))); } catch (_) {}
    }
    return 'j.' + bytesToB64Url(bytes);
  }

  async function decodeSharePayload(code) {
    if (code.startsWith('z.')) {
      const bytes = await streamBytes(b64UrlToBytes(code.slice(2)), new DecompressionStream('deflate-raw'));
      return JSON.parse(new TextDecoder().decode(bytes));
    }
    if (code.startsWith('j.')) return JSON.parse(new TextDecoder().decode(b64UrlToBytes(code.slice(2))));
    throw new Error('unknown share code');
  }

  async function readPresetFromHash() {
    try {
      const hash = window.location.hash || '';
      let raw;
      if (hash.startsWith('#p=')) raw = await decodeSharePayload(hash.slice(3));
      else if (hash.startsWith('#preset=')) raw = JSON.parse(decodeURIComponent(escape(atob(hash.slice(8)))));
      else return null;
      const c = sanitizePreset(raw);
      c.name = 'SHARED PRESET';
      c.isUser = true;
      return c;
    } catch (_) {
      return null;
    }
  }

  async function shareCurrentPreset() {
    try {
      const code = await encodeSharePayload(buildPresetPayload(currentPresetLabel()));
      const shareUrl = `${window.location.href.split('#')[0]}#p=${code}`;
      try { window.history.replaceState(null, '', `#p=${code}`); } catch (_) {}
      if (await copyText(shareUrl)) toast(`PRESET LINK COPIED (${shareUrl.length} CHARS)`);
      else toast('LINK IS IN THE ADDRESS BAR — COPY IT FROM THERE');
    } catch (_) {
      toast('SHARE FAILED');
    }
  }

  /* ==========================================================================
     4. 64-BIT AD2 (ANTIDERIVATIVE ANTIALIASING) MATH — APULSOFT FORMULATION
     ========================================================================== */
  const PI2_OVER_24 = (Math.PI * Math.PI) / 24;

  function li2Neg(u) {
    if (u <= 0) return 0;
    if (u <= 0.5) {
      let sum = 0, p = u;
      for (let k = 1; k <= 18; k++) {
        sum += (k & 1 ? -p : p) / (k * k);
        p *= u;
      }
      return sum;
    }
    const w = u / (1 + u);
    let sum = 0, p = w;
    for (let k = 1; k <= 20; k++) {
      sum += p / (k * k);
      p *= w;
    }
    const l = Math.log1p(u);
    return -sum - 0.5 * l * l;
  }

  function ad1Tanh(x) {
    const ax = Math.abs(x);
    return ax > 18.0 ? ax - Math.LN2 : ax + Math.log1p(Math.exp(-2.0 * ax)) - Math.LN2;
  }

  function ad2Tanh(x) {
    const ax = Math.abs(x);
    const e = ax > 18.0 ? 0.0 : Math.exp(-2.0 * ax);
    const mag = 0.5 * x * x - ax * Math.LN2 + 0.5 * li2Neg(e) + PI2_OVER_24;
    return x < 0 ? -mag : mag;
  }

  function createAd2Saturator() {
    let x1 = 0.0, x2 = 0.0;
    let F1 = ad2Tanh(0.0), F2 = F1;
    const d1 = (a, Fa, b, Fb) => {
      const diff = a - b;
      return Math.abs(diff) < 1e-4 ? ad1Tanh(0.5 * (a + b)) : (Fa - Fb) / diff;
    };
    return (x, drive = 1.0) => {
      const x0 = x * drive;
      const F0 = ad2Tanh(x0);
      const span = x0 - x2;
      let y;
      if (Math.abs(span) < 1e-4) {
        y = Math.tanh((x0 + x1 + x2) / 3.0);
      } else {
        y = (2.0 / span) * (d1(x0, F0, x1, F1) - d1(x1, F1, x2, F2));
      }
      x2 = x1; F2 = F1;
      x1 = x0; F1 = F0;
      return y;
    };
  }

  /* ==========================================================================
     5. ROBUST MUSIC ANALYSIS (6-BAND SPECTRAL FLUX BPM + 3-STAGE TONAL KEY)
     ========================================================================== */
  function fftRadix2(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        [re[i], re[j]] = [re[j], re[i]];
        [im[i], im[j]] = [im[j], im[i]];
      }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = (-2 * Math.PI) / len;
      const wlenRe = Math.cos(ang), wlenIm = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let wRe = 1, wIm = 0;
        for (let j = 0; j < len >> 1; j++) {
          const idx1 = i + j, idx2 = idx1 + (len >> 1);
          const uRe = re[idx1], uIm = im[idx1];
          const vRe = re[idx2] * wRe - im[idx2] * wIm;
          const vIm = re[idx2] * wIm + im[idx2] * wRe;
          re[idx1] = uRe + vRe; im[idx1] = uIm + vIm;
          re[idx2] = uRe - vRe; im[idx2] = uIm - vIm;
          const nextWRe = wRe * wlenRe - wIm * wlenIm;
          wIm = wRe * wlenIm + wIm * wlenRe;
          wRe = nextWRe;
        }
      }
    }
  }

  function ifftRadix2(re, im) {
    const n = re.length;
    for (let i = 0; i < n; i++) im[i] = -im[i];
    fftRadix2(re, im);
    const inv = 1 / n;
    for (let i = 0; i < n; i++) {
      re[i] *= inv;
      im[i] = -im[i] * inv;
    }
  }

  // 6-Band Spectral Flux + Autocorrelation + Comb-Filter Resonance BPM Estimator
  function estimateBpm(mono, sr) {
    const fftSize = 1024;
    const hop = 512;
    const frameRate = sr / hop;
    const frames = Math.floor((mono.length - fftSize) / hop);
    if (frames < 32) return { bpm: state.bpm, confidence: 0 };

    const re = new Float32Array(fftSize);
    const im = new Float32Array(fftSize);
    const hann = new Float32Array(fftSize);
    for (let i = 0; i < fftSize; i++) hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / fftSize));

    // 6 logarithmic frequency bands (Hz)
    const bandEdges = [40, 120, 320, 900, 2400, 6000, 14000];
    const bandBins = bandEdges.map(f => Math.max(1, Math.min(fftSize / 2 - 1, Math.round((f * fftSize) / sr))));
    const prevBandE = new Float32Array(6);
    const flux = new Float32Array(frames);

    for (let f = 0; f < frames; f++) {
      const base = f * hop;
      for (let i = 0; i < fftSize; i++) {
        re[i] = mono[base + i] * hann[i];
        im[i] = 0;
      }
      fftRadix2(re, im);
      let totalFlux = 0;
      for (let b = 0; b < 6; b++) {
        let e = 0;
        const b0 = bandBins[b], b1 = bandBins[b + 1];
        for (let k = b0; k < b1; k++) e += Math.hypot(re[k], im[k]);
        e /= Math.max(1, b1 - b0);
        const diff = Math.max(0, e - prevBandE[b]);
        // Slight weight emphasis on sub/kick & snare bands
        totalFlux += diff * (b < 2 ? 1.35 : 1.0);
        prevBandE[b] = e;
      }
      flux[f] = totalFlux;
    }

    // Normalize flux
    let mean = 0;
    for (let i = 0; i < frames; i++) mean += flux[i];
    mean /= frames;
    for (let i = 0; i < frames; i++) flux[i] = Math.max(0, flux[i] - mean * 0.5);

    // Combine Autocorrelation + Comb-Filter Resonance across 80..180 BPM
    let bestBpm = state.bpm, bestScore = -1, secondScore = -1;
    const scores = new Float32Array(181);
    for (let bpm = 80; bpm <= 180; bpm++) {
      const period = (60 / bpm) * frameRate;
      let comb = 0, weightSum = 0;
      for (let mult = 1; mult <= 6; mult++) {
        const lag = Math.round(period * mult);
        if (lag >= frames) break;
        let corr = 0;
        const n = frames - lag;
        for (let i = 0; i < n; i++) corr += flux[i] * flux[i + lag];
        const w = 1 / Math.sqrt(mult);
        comb += (corr / n) * w;
        weightSum += w;
      }
      const sc = weightSum > 0 ? comb / weightSum : 0;
      scores[bpm] = sc;
      if (sc > bestScore) { secondScore = bestScore; bestScore = sc; bestBpm = bpm; }
      else if (sc > secondScore && Math.abs(bpm - bestBpm) > 4) secondScore = sc;
    }

    const confidence = bestScore > 1e-6 ? Math.min(99, Math.round(((bestScore - Math.max(0, secondScore)) / bestScore) * 180 + 45)) : 0;
    return { bpm: bestBpm, confidence };
  }

  // 3-Stage Tonal Key Detection: PitchSalience + HFC Gate -> Overlapping 65% Windows -> Weighted Histogram
  function estimateKey(mono, sr, detectedBpm) {
    const fftSize = 4096;
    const re = new Float32Array(fftSize);
    const im = new Float32Array(fftSize);
    const hann = new Float32Array(fftSize);
    for (let i = 0; i < fftSize; i++) hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / fftSize));

    // Sample ~65% of audio evenly distributed, with BPM-sized 50%-overlapping windows
    const beatSamples = Math.max(fftSize, Math.floor((60 / Math.max(80, detectedBpm || 140)) * sr));
    const hop = Math.max(fftSize >> 1, Math.floor(beatSamples * 0.5));
    const totalWindows = Math.max(1, Math.floor((mono.length - fftSize) / hop));
    const maxEvalWindows = Math.max(8, Math.ceil(totalWindows * 0.65));
    const winStride = Math.max(1, Math.floor(totalWindows / maxEvalWindows));

    const chromaHist = new Float32Array(12);
    let tonalWindows = 0, evaluatedWindows = 0;

    for (let wIdx = 0; wIdx < totalWindows; wIdx += winStride) {
      const start = wIdx * hop;
      if (start + fftSize > mono.length) break;
      evaluatedWindows++;

      let rms = 0;
      for (let i = 0; i < fftSize; i++) {
        const s = mono[start + i];
        rms += s * s;
        re[i] = s * hann[i];
        im[i] = 0;
      }
      rms = Math.sqrt(rms / fftSize);
      if (rms < 0.014) continue; // Stage 1a: Silence gate

      fftRadix2(re, im);

      // Stage 1b: HFC (High Frequency Content) & PitchSalience (spectral peak prominence)
      let hfcNum = 0, hfcDen = 0, peakMag = 0, sumMag = 0, harmonicBins = 0;
      const winChroma = new Float32Array(12);
      const half = fftSize >> 1;

      for (let bin = 2; bin < half; bin++) {
        const mag = Math.hypot(re[bin], im[bin]);
        const mag2 = mag * mag;
        hfcNum += bin * mag2;
        hfcDen += mag2;

        const freq = (bin * sr) / fftSize;
        if (freq >= 65 && freq <= 2200) {
          sumMag += mag;
          harmonicBins++;
          if (mag > peakMag) peakMag = mag;
          const midi = Math.round(69 + 12 * Math.log2(freq / 440));
          winChroma[((midi % 12) + 12) % 12] += mag2;
        }
      }

      const normHfc = hfcDen > 0 ? (hfcNum / hfcDen) / half : 1.0;
      const meanMag = harmonicBins > 0 ? sumMag / harmonicBins : 1e-9;
      const pitchSalience = peakMag / Math.max(1e-9, meanMag);

      // Filter out percussive/broadband windows (high HFC or low pitch salience)
      if (normHfc > 0.24 || pitchSalience < 4.5) continue;

      // Stage 2: Weight tonal window by salience * energy
      tonalWindows++;
      const wSum = winChroma.reduce((a, b) => a + b, 0) || 1;
      const weight = rms * Math.min(20, pitchSalience);
      for (let k = 0; k < 12; k++) chromaHist[k] += (winChroma[k] / wSum) * weight;
    }

    if (tonalWindows < 2 || tonalWindows / Math.max(1, evaluatedWindows) < 0.14) {
      return { root: 0, isMinor: false, isTonal: false, label: 'ATONAL', conf: 0 };
    }

    // Stage 3: Weighted Histogram Correlation + Confidence Gating
    const total = chromaHist.reduce((a, b) => a + b, 0) || 1;
    for (let k = 0; k < 12; k++) chromaHist[k] /= total;

    let bestScore = -Infinity, secondScore = -Infinity, bestRoot = 0, bestMinor = false;
    for (let root = 0; root < 12; root++) {
      let maj = 0, min = 0;
      for (let i = 0; i < 12; i++) {
        const c = chromaHist[(i + root) % 12];
        maj += c * MAJOR_PROFILE[i];
        min += c * MINOR_PROFILE[i];
      }
      for (const [sc, isMin] of [[maj, false], [min, true]]) {
        if (sc > bestScore) { secondScore = bestScore; bestScore = sc; bestRoot = root; bestMinor = isMin; }
        else if (sc > secondScore) secondScore = sc;
      }
    }

    const margin = bestScore > 0 ? (bestScore - secondScore) / bestScore : 0;
    const conf = Math.max(35, Math.min(99, Math.round(50 + margin * 420)));
    if (conf < 42) {
      return { root: 0, isMinor: false, isTonal: false, label: 'ATONAL', conf };
    }

    return {
      root: bestRoot,
      isMinor: bestMinor,
      isTonal: true,
      label: `${PITCH_NAMES[bestRoot]} ${bestMinor ? 'MIN' : 'MAJ'}`,
      conf
    };
  }

  function computeKeyShiftSemitones(srcKey, tgtSlot) {
    if (!srcKey.isTonal || !tgtSlot.isTonal) return 0;
    const srcMaj = srcKey.isMinor ? (srcKey.root + 3) % 12 : srcKey.root;
    const tgtMaj = tgtSlot.isMinor ? (tgtSlot.root + 3) % 12 : tgtSlot.root;
    let diff = tgtMaj - srcMaj;
    if (diff > 6) diff -= 12;
    if (diff < -6) diff += 12;
    return diff;
  }

  function analyzeAudioSample(audioBuffer, slotIdx) {
    const ch0 = audioBuffer.getChannelData(0);
    const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : ch0;
    const mono = new Float32Array(ch0.length);
    for (let i = 0; i < ch0.length; i++) mono[i] = 0.5 * (ch0[i] + ch1[i]);

    const bpmRes = estimateBpm(mono, audioBuffer.sampleRate);
    const keyInfo = estimateKey(mono, audioBuffer.sampleRate, bpmRes.bpm);
    const slot = state.slots[slotIdx];
    slot.bpm = bpmRes.bpm;
    slot.key = keyInfo.label;
    slot.root = keyInfo.root;
    slot.isMinor = keyInfo.isMinor;
    slot.isTonal = keyInfo.isTonal;
    slot.conf = keyInfo.conf;

    if (slotIdx === 0) {
      slot.shift = 0;
      document.getElementById('master-key-badge').textContent = `4 SAMPLE SLOTS (${keyInfo.label})`;
      for (let i = 1; i < 4; i++) {
        state.slots[i].shift = computeKeyShiftSemitones(state.slots[i], slot);
      }
    } else {
      slot.shift = computeKeyShiftSemitones(keyInfo, state.slots[0]);
    }
    clearStretchCache();
    return { bpm: bpmRes.bpm, bpmConf: bpmRes.confidence, key: keyInfo.label, keyConf: keyInfo.conf, shift: slot.shift };
  }

  /* ==========================================================================
     6. DUAL-ENGINE TIME-STRETCHING (WSOLA RT PREVIEW + PHASE-VOCODER HQ EXPORT)
     ========================================================================== */
  const stretchCache = new Map();
  function clearStretchCache() { stretchCache.clear(); }

  // Engine 1 (Real-Time): Fast WSOLA (Waveform Similarity Overlap-Add)
  function wsolaStretchSlice(targetCtx, srcBuf, startSample, endSample, stretchFactor) {
    const sr = srcBuf.sampleRate;
    const inLen = Math.max(64, endSample - startSample);
    const outLen = Math.max(64, Math.round(inLen * stretchFactor));
    const numCh = srcBuf.numberOfChannels;
    const outBuf = targetCtx.createBuffer(numCh, outLen, sr);

    const winSize = Math.min(inLen, Math.max(256, Math.round(sr * 0.028)));
    const synHop = winSize >> 1;
    const anaHop = Math.max(1, synHop / stretchFactor);
    const searchRad = Math.min(128, winSize >> 2);

    const hann = new Float32Array(winSize);
    for (let i = 0; i < winSize; i++) hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (winSize - 1)));

    const inL = srcBuf.getChannelData(0);
    const inR = numCh > 1 ? srcBuf.getChannelData(1) : inL;
    const outL = outBuf.getChannelData(0);
    const outR = numCh > 1 ? outBuf.getChannelData(1) : null;
    const norm = new Float32Array(outLen);

    let lastBestOffset = 0;
    for (let outPos = 0; outPos < outLen; outPos += synHop) {
      const idealIn = Math.round((outPos / synHop) * anaHop);
      let bestIn = idealIn;

      // Cross-correlation search on mono mix to preserve transients & phase continuity
      if (outPos > 0 && idealIn > searchRad && idealIn + winSize + searchRad < inLen) {
        const refPos = Math.min(inLen - winSize, lastBestOffset + synHop);
        let bestCorr = -Infinity;
        for (let delta = -searchRad; delta <= searchRad; delta += 4) {
          const cand = idealIn + delta;
          let corr = 0;
          for (let j = 0; j < synHop; j += 4) {
            corr += inL[startSample + refPos + j] * inL[startSample + cand + j];
          }
          if (corr > bestCorr) { bestCorr = corr; bestIn = cand; }
        }
      }

      bestIn = Math.max(0, Math.min(Math.max(0, inLen - winSize), bestIn));
      lastBestOffset = bestIn;

      const copyLen = Math.min(winSize, outLen - outPos, inLen - bestIn);
      for (let j = 0; j < copyLen; j++) {
        const w = hann[j];
        outL[outPos + j] += inL[startSample + bestIn + j] * w;
        if (outR) outR[outPos + j] += inR[startSample + bestIn + j] * w;
        norm[outPos + j] += w;
      }
    }

    for (let i = 0; i < outLen; i++) {
      const g = norm[i] > 1e-4 ? 1 / norm[i] : 1;
      outL[i] *= g;
      if (outR) outR[i] *= g;
    }
    return outBuf;
  }

  // Engine 2 (Offline HQ): Signalsmith-inspired Phase Vocoder
  // (Horizontal + Vertical Phase Locking, Stereo Louder-Channel Phase Copy, 8 kHz Tonality Limit)
  function phaseVocoderStretchStereo(targetCtx, srcBuf, startSample, endSample, stretchFactor) {
    const sr = srcBuf.sampleRate;
    const inLen = Math.max(64, endSample - startSample);
    const outLen = Math.max(64, Math.round(inLen * stretchFactor));
    const numCh = srcBuf.numberOfChannels;
    const outBuf = targetCtx.createBuffer(numCh, outLen, sr);

    const N = 2048;
    const half = N >> 1;
    const synHop = N >> 2; // 75% overlap
    const anaHop = synHop / stretchFactor;
    const tonalityBinLimit = Math.min(half - 1, Math.round((8000 * N) / sr));

    const hann = new Float32Array(N);
    for (let i = 0; i < N; i++) hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / N));

    const inL = srcBuf.getChannelData(0);
    const inR = numCh > 1 ? srcBuf.getChannelData(1) : inL;
    const outL = outBuf.getChannelData(0);
    const outR = numCh > 1 ? outBuf.getChannelData(1) : null;
    const norm = new Float32Array(outLen);

    const reL = new Float32Array(N), imL = new Float32Array(N);
    const reR = new Float32Array(N), imR = new Float32Array(N);
    const magL = new Float32Array(half + 1), magR = new Float32Array(half + 1);
    const phL = new Float32Array(half + 1), phR = new Float32Array(half + 1);
    const prevPh = new Float32Array(half + 1);
    const synPh = new Float32Array(half + 1);
    const omega = new Float32Array(half + 1);
    for (let k = 0; k <= half; k++) omega[k] = (2 * Math.PI * k) / N;

    const wrapPi = (p) => {
      let r = (p + Math.PI) % (2 * Math.PI);
      return r < 0 ? r + Math.PI : r - Math.PI;
    };

    let frameIdx = 0;
    for (let outPos = 0; outPos < outLen; outPos += synHop) {
      const anaPos = Math.round(frameIdx * anaHop);
      frameIdx++;

      for (let i = 0; i < N; i++) {
        const sIdx = startSample + anaPos + i - (N >> 1);
        const w = hann[i];
        reL[i] = (sIdx >= startSample && sIdx < endSample) ? inL[sIdx] * w : 0;
        reR[i] = (sIdx >= startSample && sIdx < endSample) ? inR[sIdx] * w : 0;
        imL[i] = 0; imR[i] = 0;
      }

      fftRadix2(reL, imL);
      fftRadix2(reR, imR);

      // Compute magnitudes & stereo louder-channel phase
      for (let k = 0; k <= half; k++) {
        magL[k] = Math.hypot(reL[k], imL[k]);
        magR[k] = Math.hypot(reR[k], imR[k]);
        phL[k] = Math.atan2(imL[k], reL[k]);
        phR[k] = Math.atan2(imR[k], reR[k]);

        // Stereo phase copy from louder channel to prevent comb-filtering
        const domPh = magL[k] >= magR[k] ? phL[k] : phR[k];
        if (frameIdx === 1) {
          synPh[k] = domPh;
        } else if (k <= tonalityBinLimit) {
          const dPhi = wrapPi(domPh - prevPh[k] - omega[k] * anaHop);
          const trueFreq = omega[k] + dPhi / Math.max(1, anaHop);
          synPh[k] = wrapPi(synPh[k] + trueFreq * synHop);
        } else {
          // Above 8 kHz tonality limit: preserve vertical phase coherence without metallic smear
          synPh[k] = domPh;
        }
        prevPh[k] = domPh;
      }

      // Vertical phase locking around spectral peaks (multi-bin transient cohesion)
      for (let k = 2; k < tonalityBinLimit - 1; k++) {
        const m = magL[k] + magR[k];
        if (m > magL[k - 1] + magR[k - 1] && m > magL[k + 1] + magR[k + 1]) {
          const rot = synPh[k] - (magL[k] >= magR[k] ? phL[k] : phR[k]);
          for (const d of [-2, -1, 1, 2]) {
            const b = k + d;
            if (b > 0 && b < half) {
              const srcP = magL[b] >= magR[b] ? phL[b] : phR[b];
              synPh[b] = wrapPi(srcP + rot);
            }
          }
        }
      }

      // Reconstruct Hermitian spectrum
      for (let k = 0; k <= half; k++) {
        const diffLR = wrapPi(phR[k] - phL[k]);
        const pL = magL[k] >= magR[k] ? synPh[k] : wrapPi(synPh[k] - diffLR);
        const pR = magR[k] > magL[k] ? synPh[k] : wrapPi(synPh[k] + diffLR);
        reL[k] = magL[k] * Math.cos(pL);
        imL[k] = magL[k] * Math.sin(pL);
        reR[k] = magR[k] * Math.cos(pR);
        imR[k] = magR[k] * Math.sin(pR);
        if (k > 0 && k < half) {
          reL[N - k] = reL[k]; imL[N - k] = -imL[k];
          reR[N - k] = reR[k]; imR[N - k] = -imR[k];
        }
      }

      ifftRadix2(reL, imL);
      ifftRadix2(reR, imR);

      for (let i = 0; i < N; i++) {
        const dst = outPos + i - (N >> 1);
        if (dst >= 0 && dst < outLen) {
          const w = hann[i];
          outL[dst] += reL[i] * w;
          if (outR) outR[dst] += reR[i] * w;
          norm[dst] += w * w;
        }
      }
    }

    for (let i = 0; i < outLen; i++) {
      const g = norm[i] > 1e-4 ? 1 / norm[i] : 1;
      outL[i] *= g;
      if (outR) outR[i] *= g;
    }
    return outBuf;
  }

  /* ==========================================================================
     7. WEB AUDIO ENGINE & ZERO-ALLOCATION AUDIOWORKLET DSP
     ========================================================================== */
  let ctx = null;
  let nodes = null;
  let initPromise = null;
  let reverbIR = null;
  let workletModuleUrl = null;
  function getWorkletModuleUrl() {
    if (!workletModuleUrl) workletModuleUrl = URL.createObjectURL(new Blob([DSP_WORKLET_CODE], { type: 'application/javascript' }));
    return workletModuleUrl;
  }
  let playTimer = null;
  let nextStepTime = 0;
  let tickCounter = 0;
  let activeSeqVoice = null;
  let slicerPlayhead = { slot: -1, pos: 0, end: 0, active: false };

  // Timestamped UI step queue (no setTimeout drift)
  const uiStepQueue = [];

  const DSP_WORKLET_CODE = `
    const PI2_OVER_24 = (Math.PI * Math.PI) / 24;

    function li2Neg(u) {
      if (u <= 0) return 0;
      if (u <= 0.5) {
        let sum = 0, p = u;
        for (let k = 1; k <= 16; k++) {
          sum += (k & 1 ? -p : p) / (k * k);
          p *= u;
        }
        return sum;
      }
      const w = u / (1 + u);
      let sum = 0, p = w;
      for (let k = 1; k <= 18; k++) {
        sum += p / (k * k);
        p *= w;
      }
      const l = Math.log1p(u);
      return -sum - 0.5 * l * l;
    }

    function ad1Tanh(x) {
      const ax = Math.abs(x);
      return ax > 18.0 ? ax - Math.LN2 : ax + Math.log1p(Math.exp(-2.0 * ax)) - Math.LN2;
    }

    function ad2Tanh(x) {
      const ax = Math.abs(x);
      const e = ax > 18.0 ? 0.0 : Math.exp(-2.0 * ax);
      const mag = 0.5 * x * x - ax * Math.LN2 + 0.5 * li2Neg(e) + PI2_OVER_24;
      return x < 0 ? -mag : mag;
    }

    class Ad2Channel {
      constructor() { this.x1 = 0; this.x2 = 0; this.F1 = ad2Tanh(0); this.F2 = this.F1; }
      d1(a, Fa, b, Fb) {
        const diff = a - b;
        return Math.abs(diff) < 1e-4 ? ad1Tanh(0.5 * (a + b)) : (Fa - Fb) / diff;
      }
      proc(x0) {
        const F0 = ad2Tanh(x0);
        const span = x0 - this.x2;
        let y;
        if (Math.abs(span) < 1e-4) {
          y = Math.tanh((x0 + this.x1 + this.x2) / 3.0);
        } else {
          y = (2.0 / span) * (this.d1(x0, F0, this.x1, this.F1) - this.d1(this.x1, this.F1, this.x2, this.F2));
        }
        this.x2 = this.x1; this.F2 = this.F1;
        this.x1 = x0; this.F1 = F0;
        return y;
      }
    }

    class Biquad {
      constructor() { this.b0=1; this.b1=0; this.b2=0; this.a1=0; this.a2=0; this.z1=0; this.z2=0; }
      setLP(freq, sr) {
        const w0 = 2 * Math.PI * freq / sr, cos = Math.cos(w0), alpha = Math.sin(w0) / Math.SQRT2, a0 = 1 + alpha;
        this.b0 = ((1 - cos) * 0.5) / a0; this.b1 = (1 - cos) / a0; this.b2 = this.b0;
        this.a1 = (-2 * cos) / a0; this.a2 = (1 - alpha) / a0;
      }
      setHP(freq, sr) {
        const w0 = 2 * Math.PI * freq / sr, cos = Math.cos(w0), alpha = Math.sin(w0) / Math.SQRT2, a0 = 1 + alpha;
        this.b0 = ((1 + cos) * 0.5) / a0; this.b1 = -(1 + cos) / a0; this.b2 = this.b0;
        this.a1 = (-2 * cos) / a0; this.a2 = (1 - alpha) / a0;
      }
      proc(x) {
        const y = this.b0 * x + this.z1;
        this.z1 = this.b1 * x - this.a1 * y + this.z2;
        this.z2 = this.b2 * x - this.a2 * y;
        return y;
      }
    }

    class LR4 {
      constructor() { this.s1 = new Biquad(); this.s2 = new Biquad(); }
      setLP(f, sr) { this.s1.setLP(f, sr); this.s2.setLP(f, sr); }
      setHP(f, sr) { this.s1.setHP(f, sr); this.s2.setHP(f, sr); }
      proc(x) { return this.s2.proc(this.s1.proc(x)); }
    }

    class BioGlitchDspProcessor extends AudioWorkletProcessor {
      constructor() {
        super();
        this.sr = sampleRate;
        this.lpL = [new LR4(), new LR4()];
        this.hpL = [new LR4(), new LR4()];
        this.lpH = [new LR4(), new LR4()];
        this.hpH = [new LR4(), new LR4()];
        for (let c = 0; c < 2; c++) {
          this.lpL[c].setLP(90, this.sr);
          this.hpL[c].setHP(90, this.sr);
          this.lpH[c].setLP(2500, this.sr);
          this.hpH[c].setHP(2500, this.sr);
        }
        this.env = new Float64Array(3);
        this.ottDepth = 0.55;
        this.shaperDepth = 0.45;
        this.glitchProb = 0.25;
        this.glitchMode = 'STUTTER';
        this.glitchModeId = 0;
        this.ottG = new Float64Array([1, 1, 1]);
        this.ottPk = new Float64Array(3);
        this.ottCtr = 0;
        this.distDrive = 0.0;
        this.distMix = 0.0;
        this.distMode = 'AD2';
        this.bpm = 140;
        this.beatPhase = 0;

        this.ad2L = new Ad2Channel();
        this.ad2R = new Ad2Channel();

        // Pre-allocated ring buffer (zero allocations in process())
        this.ringCap = Math.floor(this.sr * 2.0);
        this.ringL = new Float32Array(this.ringCap);
        this.ringR = new Float32Array(this.ringCap);
        this.wPos = 0;
        this.sampleCounter = 0;
        this.glitchActive = 0;
        this.glitchTotalLen = 0;
        this.glitchLoopLen = 4096;
        this.glitchReadStart = 0;
        this.glitchType = 0; // 0: stutter, 1: reverse, 2: drop, 3: octave

        // Pre-allocated granular pool
        this.grainsDens = 0;
        this.grainsSize = 0.5;
        this.gActive = new Uint8Array(12);
        this.gPos = new Float64Array(12);
        this.gAge = new Int32Array(12);
        this.gLen = new Int32Array(12);
        this.gRate = new Float32Array(12);
        this.grainTimer = 0;

        // 4x Oversampled Lookahead True-Peak Limiter (5 ms lookahead)
        this.enableLimiter = false;
        this.limCap = 1024;
        this.limLookahead = Math.min(960, Math.max(64, Math.floor(this.sr * 0.005)));
        this.limBufL = new Float32Array(this.limCap);
        this.limBufR = new Float32Array(this.limCap);
        this.limPos = 0;
        this.limGain = 1.0;
        // 4-sample history for 4x Catmull-Rom intersample peak detection
        this.tpHistL = new Float64Array(4);
        this.tpHistR = new Float64Array(4);

        // Live Performance FX (1: Tape Stop, 2: 1/32 Roll, 3: Half-Speed)
        this.perfMode = 0;
        this.perfCap = Math.floor(this.sr * 2.0);
        this.perfBufL = new Float32Array(this.perfCap);
        this.perfBufR = new Float32Array(this.perfCap);
        this.perfWPos = 0;
        this.perfReadPos = 0;
        this.perfRate = 1.0;
        this.perfLoopStart = 0;
        this.perfLoopLen = 1024;

        this.port.onmessage = (e) => {
          const d = e.data;
          if (d.ottDepth !== undefined) this.ottDepth = d.ottDepth;
          if (d.shaperDepth !== undefined) this.shaperDepth = d.shaperDepth;
          if (d.glitchProb !== undefined) this.glitchProb = d.glitchProb;
          if (d.glitchMode !== undefined) {
            this.glitchMode = d.glitchMode;
            this.glitchModeId = d.glitchMode === 'REVERSE' ? 1 : (d.glitchMode === 'DROP' ? 2 : (d.glitchMode === 'OCTAVE' ? 3 : 0));
          }
          if (d.distDrive !== undefined) this.distDrive = d.distDrive;
          if (d.distMix !== undefined) this.distMix = d.distMix;
          if (d.distMode !== undefined) this.distMode = d.distMode;
          if (d.grainsDens !== undefined) this.grainsDens = d.grainsDens;
          if (d.grainsSize !== undefined) this.grainsSize = d.grainsSize;
          if (d.enableLimiter !== undefined) this.enableLimiter = d.enableLimiter;
          if (d.bpm !== undefined) this.bpm = d.bpm;
          if (d.perfMode !== undefined) {
            const nextM = d.perfMode | 0;
            if (nextM !== this.perfMode) {
              this.perfMode = nextM;
              if (nextM === 1) {
                this.perfReadPos = (this.perfWPos + this.perfCap - 16) % this.perfCap;
                this.perfRate = 1.0;
              } else if (nextM === 2) {
                this.perfLoopLen = Math.max(256, Math.floor((60 / this.bpm / 8) * this.sr));
                this.perfLoopStart = (this.perfWPos + this.perfCap - this.perfLoopLen) % this.perfCap;
                this.perfReadPos = 0;
              } else if (nextM === 3) {
                this.perfReadPos = (this.perfWPos + this.perfCap - 64) % this.perfCap;
              }
            }
          }
        };
      }

      ottBandGain(bandIdx, peak, upThresh, downThresh, makeupDb, atk, rel) {
        const c = peak > this.env[bandIdx] ? atk : rel;
        this.env[bandIdx] = c * this.env[bandIdx] + (1 - c) * peak;
        const db = 20 * Math.log10(Math.max(1e-6, this.env[bandIdx]));
        let gDb = makeupDb;
        if (db > downThresh) {
          gDb -= (db - downThresh) * 0.96;
        } else if (db < upThresh && db > -58) {
          gDb += Math.min(18, (upThresh - db) * 0.78);
        }
        return Math.pow(10, gDb * 0.05);
      }

      catmullPeak4x(h) {
        const s0 = h[0], s1 = h[1], s2 = h[2], s3 = h[3];
        let pk = Math.abs(s1);
        const a = 2 * s1;
        const b = -s0 + s2;
        const c = 2 * s0 - 5 * s1 + 4 * s2 - s3;
        const d = -s0 + 3 * s1 - 3 * s2 + s3;
        // t = 0.25, 0.5, 0.75
        const p1 = Math.abs(0.5 * (a + b * 0.25 + c * 0.0625 + d * 0.015625));
        const p2 = Math.abs(0.5 * (a + b * 0.5  + c * 0.25   + d * 0.125));
        const p3 = Math.abs(0.5 * (a + b * 0.75 + c * 0.5625 + d * 0.421875));
        if (p1 > pk) pk = p1;
        if (p2 > pk) pk = p2;
        if (p3 > pk) pk = p3;
        return pk;
      }

      process(inputs, outputs) {
        const inp = inputs[0];
        const out = outputs[0];
        if (!inp || !inp[0] || !out || !out[0]) return true;

        const inL = inp[0];
        const inR = inp[1] || inp[0];
        const outL = out[0];
        const outR = out[1] || out[0];
        const n = inL.length; // Works for any render quantum (including odd AirPods sizes)

        const atk = Math.exp(-1 / (0.004 * this.sr));
        const rel = Math.exp(-1 / (0.055 * this.sr));
        const limAtk = Math.exp(-1 / (0.0012 * this.sr));
        const limRel = Math.exp(-1 / (0.065 * this.sr));
        const beatsPerSample = (this.bpm / 60) / this.sr;
        const sixteenthSamples = Math.max(512, Math.floor((60 / this.bpm / 4) * this.sr));
        const ad2On = this.distDrive > 0.01 && (this.distMode === 'AD2' || this.distMode === 'SOFT');
        const OTT_CR = 16; // control-rate: gain computer every 16 samples
        const ottAtk = Math.pow(atk, OTT_CR), ottRel = Math.pow(rel, OTT_CR);

        for (let i = 0; i < n; i++) {
          let xL = inL[i];
          let xR = inR[i];

          this.ringL[this.wPos] = xL;
          this.ringR[this.wPos] = xR;

          // 4-Mode Probability Glitch (STUTTER, REVERSE, DROP, OCTAVE)
          if (this.glitchActive > 0) {
            const elapsed = this.glitchTotalLen - this.glitchActive;
            if (this.glitchType === 2) {
              // DROP: clean gated silence
              xL = 0; xR = 0;
            } else if (this.glitchType === 3) {
              // OCTAVE: 2x speed stutter readout
              const posInLoop = (elapsed * 2) % this.glitchLoopLen;
              const rIdx = (this.glitchReadStart + posInLoop) % this.ringCap;
              xL = this.ringL[rIdx];
              xR = this.ringR[rIdx];
            } else {
              const posInLoop = elapsed % this.glitchLoopLen;
              const rIdx = this.glitchType === 1
                ? (this.glitchReadStart + (this.glitchLoopLen - 1 - posInLoop)) % this.ringCap
                : (this.glitchReadStart + posInLoop) % this.ringCap;
              xL = this.ringL[rIdx];
              xR = this.ringR[rIdx];
            }
            this.glitchActive--;
          } else if (this.sampleCounter % sixteenthSamples === 0 && this.glitchProb > 0.01 && Math.random() < this.glitchProb * 0.45) {
            this.glitchLoopLen = Math.random() < 0.5 ? sixteenthSamples : Math.floor(sixteenthSamples * 0.5);
            this.glitchTotalLen = this.glitchLoopLen * (Math.random() < 0.5 ? 2 : 3);
            this.glitchActive = this.glitchTotalLen;
            this.glitchReadStart = (this.wPos + this.ringCap - this.glitchLoopLen) % this.ringCap;
            this.glitchType = this.glitchModeId;
          }
          this.sampleCounter++;

          // Granular Cloud (zero-allocation typed arrays)
          if (this.grainsDens > 0.02) {
            const interval = Math.max(240, Math.floor(this.sr / (4 + this.grainsDens * 28)));
            if (++this.grainTimer >= interval) {
              this.grainTimer = 0;
              for (let k = 0; k < 12; k++) {
                if (!this.gActive[k]) {
                  this.gActive[k] = 1;
                  this.gAge[k] = 0;
                  this.gLen[k] = Math.floor((0.03 + this.grainsSize * 0.14) * this.sr);
                  this.gRate[k] = Math.random() < 0.45 ? 2.0 : (Math.random() < 0.25 ? 1.5 : 1.0);
                  const lookback = Math.floor(Math.random() * this.sr * 0.45);
                  this.gPos[k] = (this.wPos + this.ringCap - lookback) % this.ringCap;
                  break;
                }
              }
            }
            let gL = 0, gR = 0;
            for (let k = 0; k < 12; k++) {
              if (!this.gActive[k]) continue;
              const win = Math.sin(Math.PI * (this.gAge[k] / this.gLen[k]));
              const idx0 = Math.floor(this.gPos[k]) % this.ringCap;
              gL += this.ringL[idx0] * win;
              gR += this.ringR[idx0] * win;
              this.gPos[k] = (this.gPos[k] + this.gRate[k]) % this.ringCap;
              if (++this.gAge[k] >= this.gLen[k]) this.gActive[k] = 0;
            }
            const gMix = this.grainsDens * 0.55;
            xL = xL * (1 - gMix * 0.4) + gL * 0.38 * gMix;
            xR = xR * (1 - gMix * 0.4) + gR * 0.38 * gMix;
          }
          this.wPos = (this.wPos + 1) % this.ringCap;

          // Beat-Synced Volume Shaper
          this.beatPhase = (this.beatPhase + beatsPerSample) % 1.0;
          if (this.shaperDepth > 0.005) {
            const pumpEnv = Math.pow(this.beatPhase, 1.85);
            const sGain = 1 - this.shaperDepth * (1 - pumpEnv);
            xL *= sGain;
            xR *= sGain;
          }

          // 64-Bit AD2 (2nd-Order ADAA) Saturation when AD2/SOFT distortion active
          if (ad2On) {
            const drv = 1.0 + this.distDrive * 7.5;
            const wetL = this.ad2L.proc(xL * drv);
            const wetR = this.ad2R.proc(xR * drv);
            const m = Math.max(0.15, this.distMix);
            xL = xL * (1 - m) + wetL * m;
            xR = xR * (1 - m) + wetR * m;
          }

          // 3-Band Linkwitz-Riley 4th-Order OTT Multiband Dynamics
          if (this.ottDepth > 0.005) {
            const lowL = this.lpL[0].proc(xL), remL = this.hpL[0].proc(xL);
            const midL = this.lpH[0].proc(remL), hiL = this.hpH[0].proc(remL);
            const lowR = this.lpL[1].proc(xR), remR = this.hpL[1].proc(xR);
            const midR = this.lpH[1].proc(remR), hiR = this.hpH[1].proc(remR);

            const pk = this.ottPk;
            let a;
            a = Math.max(Math.abs(lowL), Math.abs(lowR)); if (a > pk[0]) pk[0] = a;
            a = Math.max(Math.abs(midL), Math.abs(midR)); if (a > pk[1]) pk[1] = a;
            a = Math.max(Math.abs(hiL),  Math.abs(hiR));  if (a > pk[2]) pk[2] = a;
            if (++this.ottCtr >= OTT_CR) {
              this.ottCtr = 0;
              this.ottG[0] = this.ottBandGain(0, pk[0], -40.8, -33.8, 5.0, ottAtk, ottRel);
              this.ottG[1] = this.ottBandGain(1, pk[1], -41.8, -30.2, 5.5, ottAtk, ottRel);
              this.ottG[2] = this.ottBandGain(2, pk[2], -40.8, -35.5, 9.5, ottAtk, ottRel);
              pk[0] = 0; pk[1] = 0; pk[2] = 0;
            }
            const gLow = this.ottG[0], gMid = this.ottG[1], gHi = this.ottG[2];

            const wetL = lowL * gLow + midL * gMid + hiL * gHi;
            const wetR = lowR * gLow + midR * gMid + hiR * gHi;
            xL = xL * (1 - this.ottDepth) + wetL * this.ottDepth;
            xR = xR * (1 - this.ottDepth) + wetR * this.ottDepth;
          }

          // Live Performance FX (Master post-OTT, pre-Limiter)
          if (this.enableLimiter) {
            this.perfBufL[this.perfWPos] = xL;
            this.perfBufR[this.perfWPos] = xR;
            this.perfWPos = (this.perfWPos + 1) % this.perfCap;

            if (this.perfMode === 1) {
              // TAPE STOP: smooth deceleration + fade to silence
              const idx0 = Math.floor(this.perfReadPos) % this.perfCap;
              const idx1 = (idx0 + 1) % this.perfCap;
              const fr = this.perfReadPos - Math.floor(this.perfReadPos);
              const envFade = this.perfRate < 0.08 ? (this.perfRate / 0.08) : 1.0;
              xL = (this.perfBufL[idx0] * (1 - fr) + this.perfBufL[idx1] * fr) * envFade;
              xR = (this.perfBufR[idx0] * (1 - fr) + this.perfBufR[idx1] * fr) * envFade;
              this.perfReadPos = (this.perfReadPos + this.perfRate) % this.perfCap;
              this.perfRate *= 0.99984;
              if (this.perfRate < 0.002) { xL = 0; xR = 0; }
            } else if (this.perfMode === 2) {
              // 1/32 BEAT REPEAT ROLL
              const rIdx = (this.perfLoopStart + (this.perfReadPos % this.perfLoopLen)) % this.perfCap;
              xL = this.perfBufL[rIdx];
              xR = this.perfBufR[rIdx];
              this.perfReadPos++;
            } else if (this.perfMode === 3) {
              // HALF-SPEED (0.5x pitch & time)
              const idx0 = Math.floor(this.perfReadPos) % this.perfCap;
              const idx1 = (idx0 + 1) % this.perfCap;
              const fr = this.perfReadPos - Math.floor(this.perfReadPos);
              xL = this.perfBufL[idx0] * (1 - fr) + this.perfBufL[idx1] * fr;
              xR = this.perfBufR[idx0] * (1 - fr) + this.perfBufR[idx1] * fr;
              this.perfReadPos = (this.perfReadPos + 0.5) % this.perfCap;
              // Overrun guard: writer laps the slower reader after ~2x buffer length
              const lag = (this.perfWPos - this.perfReadPos + this.perfCap) % this.perfCap;
              if (lag > this.perfCap * 0.9) this.perfReadPos = (this.perfWPos + this.perfCap - 64) % this.perfCap;
            }
          }

          // 4x Oversampled Lookahead True-Peak Limiter (-0.3 dBTP Ceiling)
          if (this.enableLimiter) {
            this.limBufL[this.limPos] = xL;
            this.limBufR[this.limPos] = xR;
            const rIdx = (this.limPos + this.limCap - this.limLookahead) % this.limCap;
            const dL = this.limBufL[rIdx];
            const dR = this.limBufR[rIdx];
            this.limPos = (this.limPos + 1) % this.limCap;

            // Update 4-sample history & detect 4x oversampled intersample true-peak
            this.tpHistL[0] = this.tpHistL[1]; this.tpHistL[1] = this.tpHistL[2]; this.tpHistL[2] = this.tpHistL[3]; this.tpHistL[3] = xL;
            this.tpHistR[0] = this.tpHistR[1]; this.tpHistR[1] = this.tpHistR[2]; this.tpHistR[2] = this.tpHistR[3]; this.tpHistR[3] = xR;
            const tpL = this.catmullPeak4x(this.tpHistL);
            const tpR = this.catmullPeak4x(this.tpHistR);
            const peak = tpL > tpR ? tpL : tpR;

            const ceiling = 0.966; // -0.3 dBTP
            const targetG = peak > ceiling ? (ceiling / peak) : 1.0;
            const coeff = targetG < this.limGain ? limAtk : limRel;
            this.limGain = coeff * this.limGain + (1 - coeff) * targetG;

            outL[i] = Math.max(-0.99, Math.min(0.99, dL * this.limGain));
            outR[i] = Math.max(-0.99, Math.min(0.99, dR * this.limGain));
          } else {
            outL[i] = Math.tanh(xL * 0.92);
            outR[i] = Math.tanh(xR * 0.92);
          }
        }
        return true;
      }
    }
    registerProcessor('bio-glitch-dsp', BioGlitchDspProcessor);
  `;

  async function initAudio() {
    if (initPromise) {
      await initPromise;
      if (ctx && ctx.state === 'suspended') await ctx.resume();
      return;
    }
    initPromise = (async () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioCtx({ latencyHint: 'interactive' });
        if (ctx.state === 'suspended') await ctx.resume();

        reverbIR = createReverbImpulse(ctx, 2.4, 2.2);

        let bus1DspNode = null, bus2DspNode = null, masterDspNode = null;
        try {
          await ctx.audioWorklet.addModule(getWorkletModuleUrl());
          const opts = { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] };
          bus1DspNode   = new AudioWorkletNode(ctx, 'bio-glitch-dsp', opts);
          bus2DspNode   = new AudioWorkletNode(ctx, 'bio-glitch-dsp', opts);
          masterDspNode = new AudioWorkletNode(ctx, 'bio-glitch-dsp', opts);
        } catch (_) {
          bus1DspNode   = ctx.createGain();
          bus2DspNode   = ctx.createGain();
          masterDspNode = ctx.createGain();
        }

        const dryIn = ctx.createGain();
        const bus1In = ctx.createGain();
        const bus2In = ctx.createGain();
        const bus1Send = ctx.createGain();
        const bus2Send = ctx.createGain();
        const masterIn = ctx.createGain();
        const masterOut = ctx.createGain();
        masterOut.gain.value = 0.88;

        const anDry = ctx.createAnalyser(); anDry.fftSize = 256;
        const anB1 = ctx.createAnalyser();  anB1.fftSize = 256;
        const anB2 = ctx.createAnalyser();  anB2.fftSize = 256;
        const anOut = ctx.createAnalyser(); anOut.fftSize = 256;

        const b1Split = ctx.createChannelSplitter(2);
        const b1Merge = ctx.createChannelMerger(2);
        const b1DelayL = ctx.createDelay(2.0);
        const b1DelayR = ctx.createDelay(2.0);
        const b1FbL = ctx.createGain(); b1FbL.gain.value = 0.46;
        const b1FbR = ctx.createGain(); b1FbR.gain.value = 0.46;
        const b1Hp = ctx.createBiquadFilter(); b1Hp.type = 'highpass'; b1Hp.frequency.value = 140;
        const b1Lp = ctx.createBiquadFilter(); b1Lp.type = 'lowpass'; b1Lp.frequency.value = 5400;

        bus1In.connect(b1Hp);
        b1Hp.connect(b1Lp);
        b1Lp.connect(b1Split);
        b1Split.connect(b1DelayL, 0);
        b1Split.connect(b1DelayL, 1);
        b1DelayL.connect(b1FbL);
        b1FbL.connect(b1DelayR);
        b1DelayR.connect(b1FbR);
        b1FbR.connect(b1DelayL);

        b1DelayL.connect(b1Merge, 0, 0);
        b1DelayR.connect(b1Merge, 0, 1);
        b1Merge.connect(bus1DspNode);
        bus1In.connect(bus1DspNode);
        bus1DspNode.connect(bus1Send);

        const b2Conv = ctx.createConvolver(); b2Conv.buffer = reverbIR;
        const b2Hp = ctx.createBiquadFilter(); b2Hp.type = 'highpass'; b2Hp.frequency.value = 180;
        const b2Filt = ctx.createBiquadFilter(); b2Filt.type = 'lowpass'; b2Filt.frequency.value = 5200; b2Filt.Q.value = 2.2;
        bus2In.connect(b2Hp);
        b2Hp.connect(b2Conv);
        b2Conv.connect(b2Filt);
        b2Filt.connect(bus2DspNode);
        bus2DspNode.connect(bus2Send);

        const mFilt = ctx.createBiquadFilter();
        mFilt.type = 'lowpass'; mFilt.frequency.value = 17500; mFilt.Q.value = 1.4;
        const mShaper = ctx.createWaveShaper();
        mShaper.oversample = '2x';
        mShaper.curve = makeDistortionCurve(0, 'AD2');

        dryIn.connect(anDry);
        dryIn.connect(masterIn);
        bus1Send.connect(anB1);
        bus1Send.connect(masterIn);
        bus2Send.connect(anB2);
        bus2Send.connect(masterIn);

        masterIn.connect(mFilt);
        mFilt.connect(mShaper);
        mShaper.connect(masterDspNode);
        masterDspNode.connect(masterOut);
        const metroIn = ctx.createGain();
        metroIn.connect(masterDspNode);
        masterOut.connect(anOut);
        masterOut.connect(ctx.destination);

        if (masterDspNode && masterDspNode.port) {
          masterDspNode.port.postMessage({ enableLimiter: true });
        }

        bus1Send.gain.value = state.busSend.bus1;
        bus2Send.gain.value = state.busSend.bus2;

        nodes = {
          dryIn, bus1In, bus2In, bus1Send, bus2Send, masterIn, masterOut, metroIn,
          b1DelayL, b1DelayR, b1FbL, b1FbR, b1Lp, b2Filt, mFilt, mShaper,
          bus1DspNode, bus2DspNode, masterDspNode,
          anDry, anB1, anB2, anOut
        };

        generateProceduralSlots(ctx);
        syncFxParamsToAudio();
        updateFooterStatus();
      } catch (err) {
        initPromise = null;
        toast('AUDIO INIT FAILED');
        throw err;
      }
    })();
    return initPromise;
  }

  function createReverbImpulse(audioCtx, duration, decay) {
    const len = Math.floor(audioCtx.sampleRate * duration);
    const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / audioCtx.sampleRate;
        const sparkle = 1 + 0.22 * Math.sin(2 * Math.PI * (ch === 0 ? 523.25 : 659.25) * t) * Math.exp(-t * 2.8);
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * sparkle;
      }
    }
    return buf;
  }

  function makeDistortionCurve(amount, mode = 'AD2') {
    const n = 2048;
    const curve = new Float32Array(n);
    // AD2/SOFT handled natively in 64-bit AD2 inside AudioWorklet
    if (amount <= 0.1 || mode === 'AD2' || mode === 'SOFT') {
      for (let i = 0; i < n; i++) curve[i] = (i * 2) / n - 1;
      return curve;
    }
    const drive = 1 + Math.max(0, amount) * 0.45;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      const d = x * drive;
      if (mode === 'HARD') curve[i] = Math.max(-1, Math.min(1, d));
      else if (mode === 'FOLD') curve[i] = Math.sin(d * Math.PI * 0.65);
      else if (mode === 'FUZZ') {
        const a = d > 0 ? d * 1.4 : d * 0.7;
        curve[i] = Math.max(-1, Math.min(1, a / (1 + Math.abs(a))));
      } else if (mode === 'CRUNCH') {
        const s = Math.max(-1.5, Math.min(1.5, d));
        curve[i] = s - (s * s * s) / 6.75;
      } else if (mode === 'BITCRUSH') {
        const steps = Math.max(3, Math.round(28 - Math.min(22, amount * 0.7)));
        curve[i] = Math.round(x * steps) / steps;
      } else curve[i] = Math.tanh(d);
    }
    return curve;
  }

  /* ==========================================================================
     8. PROCEDURAL SAMPLE SYNTHESIS (PolyBLEP + 64-Bit AD2 + Modal + Karplus-Strong)
     ========================================================================== */
  function generateProceduralSlots(audioCtx) {
    const sr = audioCtx.sampleRate;
    const dur = (60 / 140) * 8;
    const len = Math.floor(sr * dur);

    const polyBlep = (t, dt) => {
      if (t < dt) { const x = t / dt; return x + x - x * x - 1.0; }
      if (t > 1.0 - dt) { const x = (t - 1.0) / dt; return x * x + x + x + 1.0; }
      return 0.0;
    };
    const polySaw = (phase, dt) => (2.0 * phase - 1.0) - polyBlep(phase, dt);
    const polyPulse = (phase, dt, pw = 0.5) => {
      let v = phase < pw ? 1.0 : -1.0;
      v += polyBlep(phase, dt);
      v -= polyBlep((phase + 1.0 - pw) % 1.0, dt);
      return v;
    };

    const createSvf = () => ({ ic1: 0, ic2: 0 });
    const stepSvf = (st, x, freq, q, mode = 'LP') => {
      const fClamped = Math.max(25, Math.min(freq, sr * 0.44));
      const g = Math.tan(Math.PI * fClamped / sr);
      const k = Math.max(0.25, 2.0 - 1.75 * Math.min(0.95, q));
      const a1 = 1.0 / (1.0 + g * (g + k));
      const a2 = g * a1, a3 = g * a2;
      const v3 = x - st.ic2;
      const v1 = a1 * st.ic1 + a2 * v3;
      const v2 = st.ic2 + a2 * st.ic1 + a3 * v3;
      st.ic1 = 2.0 * v1 - st.ic1;
      st.ic2 = 2.0 * v2 - st.ic2;
      if (mode === 'BP') return v1;
      if (mode === 'HP') return x - k * v1 - v2;
      return v2;
    };

    const applyStereoChorus = (bufL, bufR, rateHz, depthSec, wetMix) => {
      const copyL = new Float32Array(bufL);
      const copyR = new Float32Array(bufR);
      for (let i = 0; i < bufL.length; i++) {
        const t = i / sr;
        const modL = 0.012 + depthSec * (0.5 + 0.5 * Math.sin(2 * Math.PI * rateHz * t));
        const modR = 0.012 + depthSec * (0.5 + 0.5 * Math.sin(2 * Math.PI * (rateHz * 1.09) * t + 1.4));
        const idxL = i - modL * sr, idxR = i - modR * sr;
        let cL = bufL[i], cR = bufR[i];
        if (idxL > 1 && idxL < len - 1) {
          const i0 = Math.floor(idxL), fr = idxL - i0;
          cL = copyL[i0] * (1 - fr) + copyL[i0 + 1] * fr;
        }
        if (idxR > 1 && idxR < len - 1) {
          const i0 = Math.floor(idxR), fr = idxR - i0;
          cR = copyR[i0] * (1 - fr) + copyR[i0 + 1] * fr;
        }
        bufL[i] = bufL[i] * (1 - wetMix) + cL * wetMix;
        bufR[i] = bufR[i] * (1 - wetMix) + cR * wetMix;
      }
    };

    // SLOT 0: Color-Bass (PolyBLEP + 64-Bit AD2 Saturation)
    const b0 = audioCtx.createBuffer(2, len, sr);
    const bassRoots = [43.65, 43.65, 51.91, 58.27, 43.65, 65.41, 58.27, 51.91];
    const colorPartials = [174.61, 207.65, 261.63, 311.13, 392.00, 523.25];
    for (let ch = 0; ch < 2; ch++) {
      const d = b0.getChannelData(ch);
      const stSpread = ch === 0 ? 0.995 : 1.005;
      let pSub = 0, pGrowl = 0, pMod = 0, phSaw1 = 0, phSaw2 = 0;
      const svfMain = createSvf(), svfF1 = createSvf(), svfF2 = createSvf();
      const satBass = createAd2Saturator();

      for (let i = 0; i < len; i++) {
        const seg = Math.floor((i / len) * 8);
        const localT = ((i / len) * 8) - seg;
        const t = i / sr;
        const f = bassRoots[seg % 8];
        const vel = [1.0, 0.88, 0.95, 0.84, 1.0, 0.92, 0.86, 0.90][seg % 8];
        const click = Math.exp(-localT * 360) * (Math.random() * 2 - 1) * 0.18;
        const pitchDrop = seg === 4 ? (1 + 2.2 * Math.exp(-localT * 17)) : (1 + 0.75 * Math.exp(-localT * 52));
        const fInst = f * pitchDrop;

        const dt1 = (fInst * stSpread) / sr;
        const dt2 = (fInst * 2.0 * (ch === 0 ? 1.004 : 0.996)) / sr;
        phSaw1 = (phSaw1 + dt1) % 1.0;
        phSaw2 = (phSaw2 + dt2) % 1.0;

        pSub += (2 * Math.PI * fInst) / sr;
        pGrowl += (2 * Math.PI * fInst * (seg % 3 === 1 ? 4 : 2) * stSpread) / sr;
        pMod += (2 * Math.PI * fInst * [3, 5, 2, 7, 4, 6, 3, 8][seg]) / sr;

        const env = Math.min(1, localT * 140) * Math.exp(-localT * (seg % 2 === 0 ? 1.45 : 2.15));
        const wobble = 0.5 + 0.5 * Math.sin(localT * Math.PI * [2, 4, 1, 3, 2, 6, 1, 2][seg]);

        const blepStack = polySaw(phSaw1, dt1) * 0.55 + polyPulse(phSaw2, dt2, 0.35 + wobble * 0.3) * 0.45;
        const fm = Math.sin(pGrowl + Math.sin(pMod) * (1.4 + wobble * (seg % 2 === 0 ? 2.3 : 3.2)));

        let color = 0;
        for (let p = 0; p < colorPartials.length; p++) {
          const cf = colorPartials[p] * (ch === 0 ? 0.997 : 1.003);
          color += Math.sin(2 * Math.PI * cf * t + fm * 0.85) / colorPartials.length;
        }

        const formantRaw = blepStack * 0.55 + color * 0.75;
        const vowelOut = stepSvf(svfF1, formantRaw, 420 + wobble * 680 + Math.sin(t * 5.2 + seg) * 140, 0.68, 'BP') * 0.72
                       + stepSvf(svfF2, formantRaw, 1350 + wobble * 1250, 0.72, 'BP') * 0.52;
        const midFilt = stepSvf(svfMain, blepStack * 0.48 + fm * 0.36 + vowelOut * (seg % 2 === 0 ? 0.62 : 0.42), 280 + wobble * 2800 * env, 0.42 + wobble * 0.35, 'LP');
        d[i] = satBass(Math.sin(pSub) * 0.76 + midFilt * 1.5 + click, 1.4) * env * vel * 0.88;
      }
    }
    applyStereoChorus(b0.getChannelData(0), b0.getChannelData(1), 1.4, 0.004, 0.16);

    // SLOT 1: Felt-Piano / Rhodes + Karplus-Strong Plucked Harmonic Attack
    const b1 = audioCtx.createBuffer(2, len, sr);
    const prog = [
      [174.61, 207.65, 261.63, 311.13, 392.00],
      [138.59, 174.61, 207.65, 261.63, 311.13],
      [116.54, 174.61, 207.65, 261.63, 349.23],
      [130.81, 174.61, 196.00, 233.08, 311.13]
    ];
    for (let ch = 0; ch < 2; ch++) {
      const d = b1.getChannelData(ch);
      const svfChord = createSvf(), satChord = createAd2Saturator();
      const chorusOff = ch === 0 ? 0.0 : 1.7;
      const phases = new Float32Array(5);

      // Karplus-Strong plucked top-note string delay line per chord segment
      const segLen = Math.floor(len / 8);
      for (let seg = 0; seg < 8; seg++) {
        const chord = prog[Math.floor(seg / 2)];
        const ksFreq = chord[4] * (ch === 0 ? 0.998 : 1.002);
        const ksN = Math.max(16, Math.round(sr / ksFreq));
        const ksBuf = new Float32Array(ksN);
        for (let k = 0; k < ksN; k++) ksBuf[k] = (Math.random() * 2 - 1) * 0.22;
        let ksIdx = 0;

        for (let j = 0; j < segLen; j++) {
          const i = seg * segLen + j;
          if (i >= len) break;
          const t = i / sr;
          const localT = j / segLen;
          const vel = seg % 2 === 0 ? 1.0 : 0.82;
          const pluckEnv = Math.min(1, localT * 110) * Math.exp(-localT * 1.75);
          const hammerEnv = Math.exp(-localT * 16.0);
          const feltThump = Math.sin(2 * Math.PI * 95 * localT) * Math.exp(-localT * 65) * 0.14;
          const vib = 1 + 0.0018 * Math.sin(2 * Math.PI * 3.6 * t + chorusOff);

          // Karplus-Strong step (lowpass-filtered feedback delay)
          const nextIdx = (ksIdx + 1) % ksN;
          const ksOut = ksBuf[ksIdx];
          ksBuf[ksIdx] = 0.994 * 0.5 * (ksBuf[ksIdx] + ksBuf[nextIdx]);
          ksIdx = nextIdx;

          let sum = 0;
          for (let n = 0; n < chord.length; n++) {
            const f = chord[n] * vib * (ch === 0 ? 0.9985 : 1.0015);
            const dt = f / sr;
            phases[n] = (phases[n] + dt) % 1.0;
            const body = Math.sin(2 * Math.PI * f * t) * 0.60
                       + Math.sin(4 * Math.PI * f * t) * 0.18 * Math.exp(-localT * 4.5)
                       + polySaw(phases[n], dt) * 0.22 * Math.exp(-localT * 3.2);
            const tine = Math.sin(2 * Math.PI * f * 3.0 * t + Math.sin(2 * Math.PI * f * 7.0 * t) * 0.72 * hammerEnv) * hammerEnv * 0.16;
            sum += (body + tine) / chord.length;
          }
          d[i] = satChord(stepSvf(svfChord, sum + ksOut * 0.35 + feltThump, 1400 + pluckEnv * 3500, 0.26, 'LP'), 1.4) * pluckEnv * vel * 0.88;
        }
      }
    }
    applyStereoChorus(b1.getChannelData(0), b1.getChannelData(1), 0.85, 0.006, 0.28);

    // SLOT 2: Modal Synthesis Percussion & Foley (2-Pole Bandpass Resonator Bank)
    const b2 = audioCtx.createBuffer(2, len, sr);
    const modalProfiles = [
      [1.0, 2.32, 3.89, 5.41, 7.18, 9.64],
      [1.0, 2.76, 3.98, 5.12, 6.85, 8.30],
      [1.0, 1.58, 2.24, 3.17, 4.62, 6.45],
      [1.0, 1.41, 2.13, 2.94, 4.19, 5.88]
    ];
    for (let ch = 0; ch < 2; ch++) {
      const d = b2.getChannelData(ch);
      const satPerc = createAd2Saturator();
      for (let hit = 0; hit < 16; hit++) {
        const start = Math.floor((hit / 16) * len);
        const hLen = Math.floor(sr * 0.22);
        const kind = hit % 4;
        const vel = [1.0, 0.76, 0.90, 0.72, 0.98, 0.78, 0.86, 0.70][hit % 8];
        const panGain = (hit % 2 === 0) ? (ch === 0 ? 1.0 : 0.78) : (ch === 0 ? 0.76 : 1.0);

        if (kind === 0 && (hit === 0 || hit === 8)) {
          for (let j = 0; j < hLen && start + j < len; j++) {
            const jt = j / sr;
            const subKick = Math.sin(2 * Math.PI * (185 * Math.exp(-jt * 56) + 46) * jt) * Math.exp(-jt * 14.5);
            const transientSnap = Math.sin(2 * Math.PI * 1500 * jt) * Math.exp(-jt * 230) * 0.36;
            d[start + j] += satPerc(subKick * 1.35 + transientSnap, 1.3) * vel * 0.9;
          }
        } else if (hit === 4 || hit === 12) {
          const modes = Array.from({ length: 6 }, createSvf);
          for (let j = 0; j < hLen && start + j < len; j++) {
            const jt = j / sr;
            const exciter = (Math.random() * 2 - 1) * Math.exp(-jt * 34);
            let modalSum = 0;
            for (let m = 0; m < 6; m++) {
              modalSum += stepSvf(modes[m], exciter, 195 * modalProfiles[2][m] * (ch === 0 ? 0.996 : 1.004), 0.86 - m * 0.04, 'BP') / (m + 1);
            }
            const body = Math.sin(2 * Math.PI * (225 * Math.exp(-jt * 32) + 150) * jt) * Math.exp(-jt * 21);
            d[start + j] += satPerc(body * 0.55 + modalSum * 1.35 + exciter * 0.45, 1.35) * vel * 0.88;
          }
        } else {
          const profile = modalProfiles[(hit + ch) % modalProfiles.length];
          const baseFreq = [340, 520, 680, 440, 820, 290, 610, 940][hit % 8];
          const modes = Array.from({ length: 6 }, createSvf);
          for (let j = 0; j < hLen && start + j < len; j++) {
            const jt = j / sr;
            const exciter = (j < 6 ? (1.0 - j / 6) * 0.85 : 0.0) + (Math.random() * 2 - 1) * Math.exp(-jt * 110) * 0.45;
            let modalOut = 0;
            for (let m = 0; m < 6; m++) {
              modalOut += stepSvf(modes[m], exciter, baseFreq * profile[m] * (ch === 0 ? 0.994 : 1.006), Math.min(0.94, 0.89 - m * 0.025), 'BP') / (1.0 + m * 0.45);
            }
            d[start + j] += satPerc(modalOut * 1.65, 1.2) * vel * panGain * 0.85;
          }
        }
      }
    }

    // SLOT 3: Complextro Lead Chops (PolyBLEP + 64-Bit AD2)
    const b3 = audioCtx.createBuffer(2, len, sr);
    const leadNotes = [293.66, 349.23, 392.00, 440.00, 523.25, 440.00, 392.00, 349.23];
    for (let ch = 0; ch < 2; ch++) {
      const d = b3.getChannelData(ch);
      const svfLead = createSvf(), svfVowel = createSvf(), satLead = createAd2Saturator();
      const panDetune = ch === 0 ? 0.994 : 1.006;
      let phLead1 = 0, phLead2 = 0;
      for (let i = 0; i < len; i++) {
        const seg = Math.floor((i / len) * 8);
        const localT = ((i / len) * 8) - seg;
        const f = leadNotes[seg % 8] * (seg % 2 === 1 ? (1 - 0.12 * Math.exp(-localT * 18)) : 1) * panDetune;
        const vel = seg % 2 === 0 ? 1.0 : 0.86;
        const dt1 = f / sr, dt2 = (f * 2.003) / sr;
        phLead1 = (phLead1 + dt1) % 1.0; phLead2 = (phLead2 + dt2) % 1.0;

        const tone = polySaw(phLead1, dt1) * 0.62 + polyPulse(phLead2, dt2, 0.28) * 0.38;
        const formantSweep = stepSvf(svfVowel, tone, 640 + localT * 1150, 0.72, 'BP') * (seg % 2 === 0 ? 0.68 : 0.38);
        const env = Math.min(1, localT * 115) * Math.exp(-localT * 2.5);
        d[i] = satLead(stepSvf(svfLead, tone * 0.72 + formantSweep, 520 + Math.exp(-localT * 4.5) * 5200, 0.38, 'LP'), 1.45) * env * vel * 0.86;
      }
    }
    applyStereoChorus(b3.getChannelData(0), b3.getChannelData(1), 2.1, 0.003, 0.18);

    [b0, b1, b2, b3].forEach((buf, idx) => {
      state.slots[idx].buffer = buf;
      state.slots[idx].revBuffer = null;
      computeSlices(idx);
      applySavedSlices(idx);
    });
    clearStretchCache();
    initMidiMap();
    renderSlots();
    renderSequencer();
  }

  /* ==========================================================================
     9. 4 SLICING ALGORITHMS (TRANSIENT, RMS, FIXED, GRID)
     ========================================================================== */
  function computeSlices(slotIdx) {
    const slot = state.slots[slotIdx];
    if (!slot.buffer) return;
    const data = slot.buffer.getChannelData(0);
    const len = data.length;
    const sr = slot.buffer.sampleRate;
    const sens = slot.sens / 100;
    let markers = [0];

    if (slot.mode === 'FIXED') {
      const count = Math.max(2, Math.round(4 + sens * 16));
      for (let i = 1; i < count; i++) markers.push(Math.floor((i / count) * len));
    } else if (slot.mode === 'GRID') {
      const divs = [4, 8, 12, 16, 24, 32];
      const count = divs[Math.min(divs.length - 1, Math.floor(sens * divs.length))];
      for (let i = 1; i < count; i++) markers.push(Math.floor((i / count) * len));
    } else if (slot.mode === 'TRANSIENT') {
      const win = 512, minGap = Math.floor(sr * 0.08), thresh = 0.04 + (1 - sens) * 0.28;
      let prevE = 0;
      for (let i = 0; i < len - win; i += win) {
        let e = 0;
        for (let j = 0; j < win; j++) e += Math.abs(data[i + j]);
        e /= win;
        if (e - prevE > thresh && i - markers[markers.length - 1] > minGap) markers.push(i);
        prevE = e * 0.7 + prevE * 0.3;
      }
    } else if (slot.mode === 'RMS') {
      const win = Math.floor(sr * 0.03), minGap = Math.floor(sr * 0.12), thresh = 0.05 + (1 - sens) * 0.25;
      let armed = true;
      for (let i = 0; i < len - win; i += Math.floor(win / 2)) {
        let sum = 0;
        for (let j = 0; j < win; j++) sum += data[i + j] * data[i + j];
        const rms = Math.sqrt(sum / win);
        if (armed && rms > thresh && i - markers[markers.length - 1] > minGap) {
          markers.push(i); armed = false;
        } else if (rms < thresh * 0.6) armed = true;
      }
    }

    markers = [...new Set(markers)].sort((a, b) => a - b);
    slot.slices = markers.map((start, i) => ({
      start,
      end: i + 1 < markers.length ? markers[i + 1] : len
    }));

    if (slotIdx === state.selectedSlot) {
      document.getElementById('slice-count-badge').textContent = `${slot.slices.length} SLICES`;
    }
    clearStretchCache();
  }

  /* ==========================================================================
     10. VOICE TRIGGERING (DUAL-ENGINE STRETCH) & TWO-CLOCKS SCHEDULER
     ========================================================================== */
  function getReversedBuffer(targetCtx, slot) {
    if (!slot || !slot.buffer) return null;
    if (slot.revBuffer && slot.revBuffer.sampleRate === slot.buffer.sampleRate && slot.revBuffer.length === slot.buffer.length) {
      return slot.revBuffer;
    }
    const srcBuf = slot.buffer;
    const rev = targetCtx.createBuffer(srcBuf.numberOfChannels, srcBuf.length, srcBuf.sampleRate);
    for (let ch = 0; ch < srcBuf.numberOfChannels; ch++) {
      const sData = srcBuf.getChannelData(ch), rData = rev.getChannelData(ch);
      const last = sData.length - 1;
      for (let i = 0; i <= last; i++) rData[i] = sData[last - i];
    }
    slot.revBuffer = rev;
    return rev;
  }

  function triggerSliceVoice(targetCtx, destNodes, slotIdx, sliceIdx, time, opts = {}) {
    const slot = state.slots[slotIdx];
    if (!slot || !slot.buffer || slot.muted || !slot.slices.length) return;
    const sIdx = sliceIdx % slot.slices.length;
    const slice = slot.slices[sIdx];
    const sr = slot.buffer.sampleRate;
    const isRev = !!opts.rev;
    const baseBuf = isRev ? getReversedBuffer(targetCtx, slot) : slot.buffer;
    const startSample = isRev ? (slot.buffer.length - slice.end) : slice.start;
    const endSample = isRev ? (slot.buffer.length - slice.start) : slice.end;
    const rawDur = Math.max(0.02, (endSample - startSample) / sr);

    const totalSt = (opts.pitch || 0) + state.macros.globalPitch + slot.shift;
    const pitchRatio = Math.pow(2, totalSt / 12);
    const timeScale = slot.stretch ? ((slot.bpm || 140) / state.bpm) : 1.0;
    const effectiveStretch = timeScale * pitchRatio;

    let playBuf = baseBuf;
    let startSec = Math.max(0, startSample / sr);
    let playbackRate = pitchRatio;
    let stretchedDur = rawDur * timeScale;

    // Decoupled Time-Stretch & Pitch-Shift when slot.stretch is ON
    if (slot.stretch && Math.abs(effectiveStretch - 1.0) > 0.015) {
      const clampedStretch = Math.max(0.4, Math.min(2.5, effectiveStretch));
      if (opts.offlineHQ) {
        // Engine 2: High-Resolution Phase Vocoder for offline WAV bounce (cached per render)
        const pvKey = `${slotIdx}:${sIdx}:${isRev ? 1 : 0}:${Math.round(clampedStretch * 1000)}`;
        let pvBuf = opts.pvCache ? opts.pvCache.get(pvKey) : null;
        if (!pvBuf) {
          pvBuf = phaseVocoderStretchStereo(targetCtx, baseBuf, startSample, endSample, clampedStretch);
          if (opts.pvCache) opts.pvCache.set(pvKey, pvBuf);
        }
        playBuf = pvBuf;
        startSec = 0;
        stretchedDur = (playBuf.length / sr) / pitchRatio;
      } else {
        // Engine 1: Fast Cached WSOLA for real-time preview
        const cacheKey = `${slotIdx}:${sIdx}:${isRev ? 1 : 0}:${Math.round(clampedStretch * 100)}`;
        let cached = stretchCache.get(cacheKey);
        if (!cached) {
          cached = wsolaStretchSlice(targetCtx, baseBuf, startSample, endSample, clampedStretch);
          if (stretchCache.size > 64) stretchCache.delete(stretchCache.keys().next().value);
          stretchCache.set(cacheKey, cached);
        }
        playBuf = cached;
        startSec = 0;
        stretchedDur = (playBuf.length / sr) / pitchRatio;
      }
    } else if (!slot.stretch) {
      stretchedDur = rawDur / pitchRatio;
    }

    const gateDur = opts.maxDur ? Math.min(stretchedDur, opts.maxDur) : stretchedDur;

    const src = targetCtx.createBufferSource();
    src.buffer = playBuf;
    src.playbackRate.setValueAtTime(playbackRate, time);

    const env = targetCtx.createGain();
    const fadeIn = Math.max(0.004, opts.fadeIn || 0.004);
    const tightFade = state.macros.tight * gateDur * 0.75;
    const fadeOut = Math.max(0.006, (opts.fadeOut || 0.006) + tightFade);
    const peakGain = opts.vol ?? 0.9;

    const safeFadeIn = Math.min(fadeIn, gateDur * 0.45);
    const safeFadeOut = Math.min(fadeOut, Math.max(0.002, gateDur - safeFadeIn - 0.001));
    const sustainEnd = Math.max(safeFadeIn, gateDur - safeFadeOut);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peakGain, time + safeFadeIn);
    env.gain.setValueAtTime(peakGain, time + sustainEnd);
    env.gain.linearRampToValueAtTime(0.0001, time + gateDur);

    const panner = targetCtx.createStereoPanner();
    panner.pan.setValueAtTime(Math.max(-1, Math.min(1, opts.pan || 0)), time);

    src.connect(env);
    env.connect(panner);
    const bus = opts.bus || 'DRY';
    if (bus === 'B1') panner.connect(destNodes.bus1In);
    else if (bus === 'B2') panner.connect(destNodes.bus2In);
    else panner.connect(destNodes.dryIn);

    src.start(time, startSec, gateDur + 0.01);

    const sweepNode = opts.mFiltNode || ((targetCtx === ctx && nodes) ? nodes.mFilt : null);
    if (opts.isSeq && sweepNode) {
      const mFilt = state.fx.master.find(f => f.type === 'FILTER' && !f.bypassed);
      if (mFilt && mFilt.p1 < 0.88) {
        const baseHz = 120 * Math.pow(150, mFilt.p1);
        const peakHz = Math.min(19500, baseHz * (1.8 + mFilt.p2 * 2.5));
        sweepNode.frequency.cancelScheduledValues(time);
        sweepNode.frequency.setValueAtTime(peakHz, time);
        sweepNode.frequency.exponentialRampToValueAtTime(Math.max(40, baseHz), time + Math.min(0.24, gateDur));
      }
    }

    if (opts.isSeq && targetCtx === ctx) {
      if (activeSeqVoice && activeSeqVoice.time < time) {
        try {
          activeSeqVoice.env.gain.cancelScheduledValues(time);
          activeSeqVoice.env.gain.setValueAtTime(Math.max(0.0001, activeSeqVoice.env.gain.value), time);
          activeSeqVoice.env.gain.linearRampToValueAtTime(0.0001, time + 0.004);
          activeSeqVoice.src.stop(time + 0.006);
        } catch (_) {}
      }
      activeSeqVoice = { src, env, time };
    }

    if (targetCtx === ctx && slotIdx === state.selectedSlot) {
      slicerPlayhead = { slot: slotIdx, pos: slice.start, end: slice.end, active: true, startTime: time, dur: gateDur };
    }
  }

  function triggerMetronome(time, tickIdx) {
    if (state.metro === 'OFF' || !ctx || !nodes) return;
    let isKick = false, isSnare = false, isHat = false;
    if (state.metro === 'KICK') {
      isKick = tickIdx % 4 === 0;
      isHat = tickIdx % 4 === 2;
    } else if (state.metro === 'DUBSTEP') {
      isKick = tickIdx % 16 === 0 || tickIdx % 16 === 10;
      isSnare = tickIdx % 16 === 8;
      isHat = tickIdx % 2 === 0;
    } else if (state.metro === 'DNB') {
      isKick = tickIdx % 16 === 0 || tickIdx % 16 === 10;
      isSnare = tickIdx % 16 === 4 || tickIdx % 16 === 12;
      isHat = tickIdx % 2 === 0;
    } else if (state.metro === 'RHYTHM') {
      isKick = tickIdx % 16 === 0 || tickIdx % 16 === 6 || tickIdx % 16 === 10;
      isSnare = tickIdx % 16 === 4 || tickIdx % 16 === 12;
      isHat = tickIdx % 2 === 1;
    }

    if (isKick) {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.frequency.setValueAtTime(165, time);
      osc.frequency.exponentialRampToValueAtTime(46, time + 0.08);
      g.gain.setValueAtTime(0.46, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
      osc.connect(g); g.connect(nodes.metroIn);
      osc.start(time); osc.stop(time + 0.17);
    }
    if (isSnare) {
      const osc = ctx.createOscillator(), og = ctx.createGain();
      osc.frequency.setValueAtTime(210, time);
      osc.frequency.exponentialRampToValueAtTime(145, time + 0.06);
      og.gain.setValueAtTime(0.26, time);
      og.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
      osc.connect(og); og.connect(nodes.metroIn);
      osc.start(time); osc.stop(time + 0.12);

      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.12), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.035));
      const src = ctx.createBufferSource(); src.buffer = buf;
      const ng = ctx.createGain(); ng.gain.setValueAtTime(0.28, time);
      src.connect(ng); ng.connect(nodes.metroIn); src.start(time);
    }
    if (isHat) {
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.03), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.008));
      const src = ctx.createBufferSource(); src.buffer = buf;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
      const hg = ctx.createGain(); hg.gain.setValueAtTime(0.09, time);
      src.connect(hp); hp.connect(hg); hg.connect(nodes.metroIn); src.start(time);
    }
  }

  function sampleScalePitch() {
    const scale = SCALES[state.scale] || SCALES.PENTATONIC;
    const st = scale[Math.floor(Math.random() * scale.length)];
    return state.bipolarPitch && Math.random() < 0.5 ? -st : st;
  }

  function scheduleTick(tickIdx, time) {
    const sixteenthDur = (60 / state.bpm) / 4;
    // MPC 16th-note swing on odd ticks (50% = straight, up to 72% = heavy shuffle)
    const swingDelay = (tickIdx % 2 === 1) ? ((state.swing - 50) / 50) * (sixteenthDur * 0.66) : 0;
    const swungTime = time + swingDelay;
    triggerMetronome(swungTime, tickIdx);

    const stepIdx = state.steps.findIndex(s => s.startTick === tickIdx);
    if (stepIdx === -1) return -1;

    const step = state.steps[stepIdx];
    if (!step || step.isEmpty || Math.random() > state.macros.chance) return stepIdx;

    let ref = state.groupMap[step.groupId] || { slotIdx: 0, sliceIdx: 0 };
    if (state.macros.nudge > 0 && Math.random() < state.macros.nudge) {
      const slot = state.slots[ref.slotIdx];
      if (slot && slot.slices.length) {
        ref = { slotIdx: ref.slotIdx, sliceIdx: Math.floor(Math.random() * slot.slices.length) };
      }
    }

    const spanDur = sixteenthDur * (step.span || 1);
    const effGate = 1 - (1 - step.gate) * state.macros.gate;
    const totalDur = spanDur * Math.max(0.10, effGate);
    const reps = step.reps || 1;
    const repDur = totalDur / reps;
    const livePitch = Math.random() < state.macros.randPitch ? sampleScalePitch() : 0;

    // Micro-timing (±8ms) & velocity (±12%) humanize
    const hum = state.humanize / 100;
    const humTime = hum > 0 ? Math.max(0, swungTime + (Math.random() - 0.5) * 0.016 * hum) : swungTime;
    const baseVol = step.vol ?? 0.9;
    const humVol = hum > 0 ? Math.max(0.1, baseVol * (1 + (Math.random() - 0.5) * 0.24 * hum)) : baseVol;

    for (let r = 0; r < reps; r++) {
      triggerSliceVoice(ctx, nodes, ref.slotIdx, ref.sliceIdx, humTime + r * repDur, {
        maxDur: repDur,
        pitch: step.pitch + livePitch,
        fadeIn: step.fadeIn * 0.06,
        fadeOut: step.fadeOut * 0.06,
        vol: humVol,
        bus: step.bus,
        rev: !!step.rev,
        pan: step.pan || 0,
        isSeq: true
      });
    }
    return stepIdx;
  }

  function schedulerLoop() {
    if (!state.playing || !ctx) return;
    const scheduleAheadTime = 0.08;
    while (nextStepTime < ctx.currentTime + scheduleAheadTime) {
      const tick = tickCounter % state.patternLen;
      if (state.chainAB && tick === 0 && tickCounter > 0) {
        switchBank(state.activeBank === 'A' ? 'B' : 'A', true);
      }
      const triggeredStepIdx = scheduleTick(tick, nextStepTime);
      if (triggeredStepIdx !== -1) {
        uiStepQueue.push({ stepIdx: triggeredStepIdx, time: nextStepTime });
      }
      nextStepTime += (60 / state.bpm) / 4;
      tickCounter++;
    }
    playTimer = setTimeout(schedulerLoop, 20);
  }

  async function togglePlay() {
    await initAudio();
    state.playing = !state.playing;
    window.dispatchEvent(new CustomEvent('slice:playback-change'));
    const btn = document.getElementById('btn-play');
    if (state.playing) {
      btn.textContent = '■ STOP';
      btn.classList.add('active');
      tickCounter = 0;
      uiStepQueue.length = 0;
      activeSeqVoice = null;
      nextStepTime = ctx.currentTime + 0.03;
      schedulerLoop();
      requestRedraw();
    } else {
      btn.textContent = '▶ PLAY';
      btn.classList.remove('active');
      clearTimeout(playTimer);
      uiStepQueue.length = 0;
      state.currentStep = -1;
      highlightPlayingStep(-1);
      requestRedraw();
    }
  }

  /* ==========================================================================
     11. OFFLINE HQ WAV BOUNCE (PHASE-VOCODER + AD2 + 4x TRUE-PEAK LIMITER)
     ========================================================================== */
  function applyOfflineMasterDsp(audioBuffer) {
    const sr = audioBuffer.sampleRate;
    const len = audioBuffer.length;
    const chL = audioBuffer.getChannelData(0);
    const chR = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : chL;

    const mDist = state.fx.master.find(f => f.type === 'DISTORTION' && !f.bypassed);
    const ad2L = createAd2Saturator(), ad2R = createAd2Saturator();
    const useAd2 = mDist && (mDist.mode === 'AD2' || mDist.mode === 'SOFT') && mDist.p1 > 0.01;
    const drv = useAd2 ? 1.0 + mDist.p1 * 7.5 : 1.0;
    const mix = useAd2 ? Math.max(0.15, mDist.p2) : 0;

    // 4x Oversampled Lookahead True-Peak Limiter (-0.3 dBTP)
    const lookahead = Math.floor(sr * 0.005);
    const limCap = 1024;
    const bufL = new Float32Array(limCap), bufR = new Float32Array(limCap);
    const hL = new Float64Array(4), hR = new Float64Array(4);
    const limAtk = Math.exp(-1 / (0.0012 * sr));
    const limRel = Math.exp(-1 / (0.065 * sr));
    let limPos = 0, limGain = 1.0;

    const peak4x = (h) => {
      const s0 = h[0], s1 = h[1], s2 = h[2], s3 = h[3];
      let pk = Math.abs(s1);
      const a = 2 * s1, b = -s0 + s2, c = 2 * s0 - 5 * s1 + 4 * s2 - s3, d = -s0 + 3 * s1 - 3 * s2 + s3;
      const p1 = Math.abs(0.5 * (a + b * 0.25 + c * 0.0625 + d * 0.015625));
      const p2 = Math.abs(0.5 * (a + b * 0.5  + c * 0.25   + d * 0.125));
      const p3 = Math.abs(0.5 * (a + b * 0.75 + c * 0.5625 + d * 0.421875));
      return Math.max(pk, p1, p2, p3);
    };

    for (let i = 0; i < len; i++) {
      let xL = chL[i], xR = chR[i];
      if (useAd2) {
        xL = xL * (1 - mix) + ad2L(xL, drv) * mix;
        xR = xR * (1 - mix) + ad2R(xR, drv) * mix;
      }
      bufL[limPos] = xL; bufR[limPos] = xR;
      const rIdx = (limPos + limCap - lookahead) % limCap;
      const dL = bufL[rIdx], dR = bufR[rIdx];
      limPos = (limPos + 1) % limCap;

      hL[0] = hL[1]; hL[1] = hL[2]; hL[2] = hL[3]; hL[3] = xL;
      hR[0] = hR[1]; hR[1] = hR[2]; hR[2] = hR[3]; hR[3] = xR;
      const pk = Math.max(peak4x(hL), peak4x(hR));
      const targetG = pk > 0.966 ? (0.966 / pk) : 1.0;
      const coeff = targetG < limGain ? limAtk : limRel;
      limGain = coeff * limGain + (1 - coeff) * targetG;

      chL[i] = Math.max(-0.99, Math.min(0.99, dL * limGain));
      if (chR !== chL) chR[i] = Math.max(-0.99, Math.min(0.99, dR * limGain));
    }
  }

  // What actually plays when A→B chain is on: both banks back to back.
  function getExportPatterns() {
    const cur = captureBankState();
    if (!state.chainAB) return [cur];
    const other = state.activeBank === 'A' ? 'B' : 'A';
    let otherData = state.banks[other];
    if (!otherData) {
      otherData = captureBankState();
      const last = otherData.steps[otherData.steps.length - 1];
      if (last) { last.reps = last.reps < 2 ? 2 : 4; last.rev = !last.rev; }
    }
    return state.activeBank === 'A' ? [cur, otherData] : [otherData, cur];
  }

  function scheduleOfflinePattern(off, dest, mFiltNode, pat, t0, sixteenth, pvCache) {
    const hum = state.humanize / 100;
    for (let i = 0; i < pat.steps.length; i++) {
      const step = pat.steps[i];
      if (!step || step.isEmpty || Math.random() > state.macros.chance) continue;
      let ref = pat.groupMap[step.groupId] || { slotIdx: 0, sliceIdx: 0 };
      if (state.macros.nudge > 0 && Math.random() < state.macros.nudge) {
        const sl = state.slots[ref.slotIdx];
        if (sl && sl.slices.length) ref = { slotIdx: ref.slotIdx, sliceIdx: Math.floor(Math.random() * sl.slices.length) };
      }
      const spanDur = sixteenth * (step.span || 1);
      const effGate = 1 - (1 - step.gate) * state.macros.gate;
      const reps = step.reps || 1;
      const repDur = (spanDur * Math.max(0.10, effGate)) / reps;
      const livePitch = Math.random() < state.macros.randPitch ? sampleScalePitch() : 0;
      const swingDelay = (step.startTick % 2 === 1) ? ((state.swing - 50) / 50) * (sixteenth * 0.66) : 0;
      const humOffset = hum > 0 ? (Math.random() - 0.5) * 0.016 * hum : 0;
      const baseVol = step.vol ?? 0.9;
      const humVol = hum > 0 ? Math.max(0.1, baseVol * (1 + (Math.random() - 0.5) * 0.24 * hum)) : baseVol;
      const stepT = Math.max(0, t0 + step.startTick * sixteenth + swingDelay + humOffset);
      for (let r = 0; r < reps; r++) {
        triggerSliceVoice(off, dest, ref.slotIdx, ref.sliceIdx, stepT + r * repDur, {
          maxDur: repDur,
          pitch: step.pitch + livePitch,
          fadeIn: step.fadeIn * 0.06,
          fadeOut: step.fadeOut * 0.06,
          vol: humVol,
          bus: step.bus,
          rev: !!step.rev,
          pan: step.pan || 0,
          offlineHQ: true,
          isSeq: true,
          mFiltNode,
          pvCache
        });
      }
    }
  }

  // mode 'LOOP': renders warm-up cycle(s) first, keeps only the last `repeats` cycles ->
  //              reverb/delay tails of the previous cycle ring into the start = seamless loop.
  // mode 'TAIL': one-shot, keeps the full FX tail after the last step.
  async function renderPatternOfflineBuffer({ mode = 'LOOP', repeats = 1, normalize = false } = {}) {
    await initAudio();
    await new Promise(r => setTimeout(r, 30)); // let the toast paint before the heavy render
    const sr = ctx.sampleRate; // match live context so the cached reverb IR is valid
    const sixteenth = (60 / state.bpm) / 4;
    const patterns = getExportPatterns();
    const cycleTicks = patterns.reduce((a, pt) => a + pt.patternLen, 0);
    const cycleDur = cycleTicks * sixteenth;
    const isLoop = mode !== 'TAIL';
    const warmCycles = isLoop ? Math.min(2, Math.max(1, Math.ceil(2.5 / cycleDur))) : 0;
    const tailDur = isLoop ? 0 : 3.2;
    const lookahead = Math.min(960, Math.max(64, Math.floor(sr * 0.005))); // limiter latency
    const warmFrames = Math.round(warmCycles * cycleDur * sr);
    const outFrames = Math.round(cycleDur * repeats * sr) + Math.round(tailDur * sr);
    const off = new OfflineAudioContext(2, warmFrames + outFrames + lookahead + 256, sr);

    // Same AudioWorklet DSP as live (OTT, glitch, shaper, grains, AD2, TP limiter)
    let offB1Dsp, offB2Dsp, offMDsp, offWorkletOk = false;
    try {
      await off.audioWorklet.addModule(getWorkletModuleUrl());
      const opts = { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] };
      offB1Dsp = new AudioWorkletNode(off, 'bio-glitch-dsp', opts);
      offB2Dsp = new AudioWorkletNode(off, 'bio-glitch-dsp', opts);
      offMDsp = new AudioWorkletNode(off, 'bio-glitch-dsp', opts);
      offB1Dsp.port.postMessage(buildRackDspParams(state.fx.bus1));
      offB2Dsp.port.postMessage(buildRackDspParams(state.fx.bus2));
      offMDsp.port.postMessage({ ...buildRackDspParams(state.fx.master), enableLimiter: true });
      offWorkletOk = true;
    } catch (_) {
      offB1Dsp = off.createGain(); offB2Dsp = off.createGain(); offMDsp = off.createGain();
    }
    console.info('[SLICE//01] offline render — worklet FX:', offWorkletOk, '| mode:', mode, '| cycles:', warmCycles, '+', repeats);

    const dryIn = off.createGain();
    const bus1In = off.createGain();
    const bus2In = off.createGain();
    const b1Send = off.createGain(); b1Send.gain.value = state.busSend.bus1;
    const b2Send = off.createGain(); b2Send.gain.value = state.busSend.bus2;
    const masterIn = off.createGain();

    // Bus 1: HP/LP -> ping-pong delay (mirrors live graph)
    const b1Del = state.fx.bus1.find(f => f.type === 'DELAY' && !f.bypassed);
    const oB1Hp = off.createBiquadFilter(); oB1Hp.type = 'highpass'; oB1Hp.frequency.value = 140;
    const oB1Lp = off.createBiquadFilter(); oB1Lp.type = 'lowpass'; oB1Lp.frequency.value = 5400;
    const oSplit = off.createChannelSplitter(2), oMerge = off.createChannelMerger(2);
    const oDL = off.createDelay(2.0), oDR = off.createDelay(2.0);
    const oFbL = off.createGain(), oFbR = off.createGain();
    const dTime = b1Del ? (60 / state.bpm) * (0.25 + b1Del.p1 * 0.75) : 0.25;
    oDL.delayTime.value = dTime; oDR.delayTime.value = dTime * 1.5;
    oFbL.gain.value = oFbR.gain.value = b1Del ? b1Del.p2 * 0.78 : 0;
    bus1In.connect(oB1Hp); oB1Hp.connect(oB1Lp); oB1Lp.connect(oSplit);
    oSplit.connect(oDL, 0); oSplit.connect(oDL, 1);
    oDL.connect(oFbL); oFbL.connect(oDR); oDR.connect(oFbR); oFbR.connect(oDL);
    oDL.connect(oMerge, 0, 0); oDR.connect(oMerge, 0, 1);
    oMerge.connect(offB1Dsp); bus1In.connect(offB1Dsp);
    offB1Dsp.connect(b1Send);

    // Bus 2: HP -> same reverb IR as live -> filter
    const oB2Hp = off.createBiquadFilter(); oB2Hp.type = 'highpass'; oB2Hp.frequency.value = 180;
    const b2Conv = off.createConvolver();
    b2Conv.buffer = (reverbIR && reverbIR.sampleRate === sr) ? reverbIR : createReverbImpulse(off, 2.4, 2.2);
    const oB2Filt = off.createBiquadFilter(); oB2Filt.type = 'lowpass';
    const b2FiltState = state.fx.bus2.find(f => f.type === 'FILTER' && !f.bypassed);
    oB2Filt.frequency.value = b2FiltState ? 180 * Math.pow(90, b2FiltState.p1) : 16000;
    oB2Filt.Q.value = b2FiltState ? 0.7 + b2FiltState.p2 * 10 : 2.2;
    bus2In.connect(oB2Hp); oB2Hp.connect(b2Conv); b2Conv.connect(oB2Filt);
    oB2Filt.connect(offB2Dsp); offB2Dsp.connect(b2Send);

    // Master: filter -> waveshaper -> worklet (OTT/AD2/limiter) -> out gain
    const mFilt = off.createBiquadFilter();
    const mFiltState = state.fx.master.find(f => f.type === 'FILTER' && !f.bypassed);
    mFilt.type = mFiltState ? (mFiltState.mode === 'HP' ? 'highpass' : (mFiltState.mode === 'BP' ? 'bandpass' : 'lowpass')) : 'lowpass';
    mFilt.frequency.value = mFiltState ? 120 * Math.pow(150, mFiltState.p1) : 19000;
    mFilt.Q.value = mFiltState ? 0.7 + mFiltState.p2 * 14 : 1;
    const mDistState = state.fx.master.find(f => f.type === 'DISTORTION' && !f.bypassed);
    const mShaper = off.createWaveShaper();
    mShaper.oversample = '2x';
    mShaper.curve = makeDistortionCurve(mDistState ? mDistState.p1 * 32 : 0, mDistState ? mDistState.mode : 'AD2');

    dryIn.connect(masterIn);
    b1Send.connect(masterIn);
    b2Send.connect(masterIn);
    const oMasterOut = off.createGain(); oMasterOut.gain.value = 0.88;
    masterIn.connect(mFilt);
    mFilt.connect(mShaper);
    mShaper.connect(offMDsp);
    offMDsp.connect(oMasterOut);
    oMasterOut.connect(off.destination);

    const dest = { dryIn, bus1In, bus2In };
    const pvCache = new Map();
    const totalCycles = warmCycles + repeats;
    for (let c = 0; c < totalCycles; c++) {
      let tOff = c * cycleDur;
      for (const pat of patterns) {
        scheduleOfflinePattern(off, dest, mFilt, pat, tOff, sixteenth, pvCache);
        tOff += pat.patternLen * sixteenth;
      }
    }

    const rendered = await off.startRendering();
    // Worklet already ran AD2 + 4x TP limiter; JS fallback only if worklet unavailable
    if (!offWorkletOk) applyOfflineMasterDsp(rendered);

    // Cut warm-up and compensate the limiter's lookahead latency so the downbeat sits at sample 0
    const start = warmFrames + lookahead;
    const frames = Math.max(1, Math.min(outFrames, rendered.length - start));
    const out = ctx.createBuffer(2, frames, sr);
    for (let ch = 0; ch < 2; ch++) {
      out.copyToChannel(rendered.getChannelData(ch).subarray(start, start + frames), ch);
    }

    if (!isLoop) { // short fade so the one-shot never ends on a click
      const fadeLen = Math.min(Math.floor(sr * 0.05), frames >> 2);
      for (let ch = 0; ch < 2; ch++) {
        const d = out.getChannelData(ch);
        for (let i = 0; i < fadeLen; i++) d[frames - 1 - i] *= i / fadeLen;
      }
    }

    if (normalize) { // boost-only normalize to -1 dBFS (keeps limiter headroom)
      let peak = 0;
      for (let ch = 0; ch < 2; ch++) {
        const d = out.getChannelData(ch);
        for (let i = 0; i < frames; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; }
      }
      const target = 0.891;
      if (peak > 1e-4 && peak < target) {
        const g = Math.min(4, target / peak);
        for (let ch = 0; ch < 2; ch++) {
          const d = out.getChannelData(ch);
          for (let i = 0; i < frames; i++) d[i] *= g;
        }
      }
    }
    return { buffer: out, ticks: cycleTicks * repeats };
  }

  async function renderPatternWavBlob() {
    const modeSel = document.getElementById('sel-export').value;
    const bits = Number(document.getElementById('sel-bits').value) === 16 ? 16 : 24;
    const normalize = document.getElementById('btn-norm').classList.contains('active');
    const isTail = modeSel === 'TAIL';
    const repeats = modeSel === 'LOOP2' ? 2 : (modeSel === 'LOOP4' ? 4 : 1);
    const { buffer, ticks } = await renderPatternOfflineBuffer({ mode: isTail ? 'TAIL' : 'LOOP', repeats, normalize });
    const wavBlob = encodeWav(buffer, bits, { bpm: state.bpm, beats: ticks / 4, oneShot: isTail });
    const lenTxt = ticks % 16 === 0 ? `${ticks / 16}BAR` : `${ticks}STP`;
    const filename = `SLICE01_${safeFileName(currentPresetLabel(), 'LOOP')}_${state.bpm}BPM_${lenTxt}${isTail ? '_TAIL' : ''}_${bits}bit.wav`;
    if (cachedExportWav.url) URL.revokeObjectURL(cachedExportWav.url);
    cachedExportWav = { url: URL.createObjectURL(wavBlob), filename };
    return cachedExportWav;
  }

  async function resampleToActiveSlot() {
    try {
      toast('RESAMPLING LOOP + FX INTO SLOT ' + (state.selectedSlot + 1) + '...');
      const { buffer: rendered } = await renderPatternOfflineBuffer({ mode: 'LOOP', repeats: 1 });
      const idx = state.selectedSlot;
      const slot = state.slots[idx];
      slot.buffer = rendered;
      slot.revBuffer = null;
      slot.name = `RESAMPLE_${state.bpm}B_S${idx + 1}.wav`;
      slot.bpm = state.bpm;
      const info = analyzeAudioSample(rendered, idx);
      slot.bpm = state.bpm; // lock exact project BPM for tight loop resampling
      computeSlices(idx);
      renderSlots();
      renderSequencer();
      requestRedraw();
      toast(`RESAMPLED → SLOT ${idx + 1} (${slot.slices.length} SLICES · ${info.key})`);
    } catch (_) {
      toast('RESAMPLE FAILED');
    }
  }

  let exportBusy = false;
  async function exportPatternWav() {
    if (exportBusy) return;
    exportBusy = true;
    const btn = document.getElementById('btn-export');
    btn.disabled = true;
    try {
      toast('BOUNCING WAV: PHASE-VOCODER + FULL FX CHAIN...');
      const { url, filename } = await renderPatternWavBlob();
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      toast(`WAV EXPORTED: ${filename}`);
    } catch (err) {
      console.error(err);
      toast('WAV EXPORT FAILED');
    } finally {
      exportBusy = false;
      btn.disabled = false;
    }
  }

  // PCM WAV (16-bit TPDF-dithered or 24-bit) + ACID chunk so DAWs can read tempo/beat count of loops.
  function encodeWav(audioBuffer, bits = 24, meta = {}) {
    const numCh = audioBuffer.numberOfChannels, sampleRate = audioBuffer.sampleRate, numFrames = audioBuffer.length;
    const bytes = bits === 16 ? 2 : 3;
    const dataSize = numFrames * numCh * bytes;
    const total = 76 + dataSize;
    const buf = new ArrayBuffer(total);
    const view = new DataView(buf);
    const writeStr = (o, str) => { for (let i = 0; i < str.length; i++) view.setUint8(o + i, str.charCodeAt(i)); };

    writeStr(0, 'RIFF'); view.setUint32(4, total - 8, true); writeStr(8, 'WAVE');
    writeStr(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
    view.setUint16(22, numCh, true); view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numCh * bytes, true); view.setUint16(32, numCh * bytes, true);
    view.setUint16(34, bits, true);
    writeStr(36, 'acid'); view.setUint32(40, 24, true);
    view.setUint32(44, meta.oneShot ? 0x01 : 0x04, true);   // flags: one-shot / stretchable loop
    view.setUint16(48, 60, true);                            // root note (unused)
    view.setUint16(50, 0x8000, true);
    view.setFloat32(52, 0, true);
    view.setUint32(56, Math.max(1, Math.round(meta.beats || 4)), true); // number of beats
    view.setUint16(60, 4, true); view.setUint16(62, 4, true);           // meter 4/4
    view.setFloat32(64, meta.bpm || 120, true);                          // tempo
    writeStr(68, 'data'); view.setUint32(72, dataSize, true);

    const channels = [];
    for (let c = 0; c < numCh; c++) channels.push(audioBuffer.getChannelData(c));
    let o = 76;
    for (let i = 0; i < numFrames; i++) {
      for (let c = 0; c < numCh; c++) {
        let x = channels[c][i];
        if (bits === 16) {
          x += (Math.random() - Math.random()) / 32768; // TPDF dither
          x = Math.max(-1, Math.min(1, x));
          view.setInt16(o, Math.round(x < 0 ? x * 32768 : x * 32767), true);
          o += 2;
        } else {
          x = Math.max(-1, Math.min(1, x));
          const v = Math.round(x < 0 ? x * 8388608 : x * 8388607);
          view.setUint8(o, v & 255);
          view.setUint8(o + 1, (v >> 8) & 255);
          view.setUint8(o + 2, (v >> 16) & 255);
          o += 3;
        }
      }
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  /* ==========================================================================
     12. SAMPLE BAY & SLICER TOOLBAR RENDERERS
     ========================================================================== */
  function updateSlicerToolbar() {
    const slot = state.slots[state.selectedSlot];
    if (!slot) return;
    document.getElementById('slicer-slot-title').textContent = `SLOT ${state.selectedSlot + 1} — ${slot.name}`;
    document.querySelectorAll('#slicer-modes .mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === slot.mode);
    });
    const stretchBtn = document.getElementById('btn-stretch');
    if (stretchBtn) stretchBtn.classList.toggle('active', !!slot.stretch);
    const zoomBtn = document.getElementById('btn-zoom-reset');
    if (zoomBtn) {
      zoomBtn.textContent = `${state.slicerZoom.toFixed(1)}×`;
      zoomBtn.classList.toggle('active', state.slicerZoom > 1.01);
    }
    document.getElementById('slice-param-slider').value = slot.sens;
    const labelMap = { TRANSIENT: 'SENS', RMS: 'SENS', FIXED: 'STEPS', GRID: 'DIV' };
    document.getElementById('slice-param-label').textContent = labelMap[slot.mode] || 'SENS';
    document.getElementById('slice-count-badge').textContent = `${slot.slices.length} SLICES`;
  }

  function renderSlots() {
    const list = document.getElementById('slots-list');
    if (!list) return;
    list.innerHTML = '';

    state.slots.forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = `slot-row ${idx === state.selectedSlot ? 'selected' : ''} ${slot.muted ? 'muted' : ''}`;
      const shiftTxt = slot.shift !== 0 ? `${slot.shift > 0 ? '+' : ''}${slot.shift}st` : '0st';

      row.innerHTML = `
        <div class="slot-bar" style="background:${SLOT_COLORS[idx]}"></div>
        <div class="slot-info">
          <div class="slot-title mono">${idx + 1}. ${escapeHtml(slot.name)}</div>
          <div class="slot-meta mono">
            <span>${slot.bpm}B</span>
            <span>${escapeHtml(slot.key)}${slot.isTonal && slot.conf ? `·${slot.conf}%` : ''}</span>
            <span>${shiftTxt}</span>
            <span>${slot.slices.length} SL</span>
          </div>
        </div>
        <div class="slot-actions">
          <button class="mini-btn" data-act="upload" title="Load Audio File">↑</button>
          <button class="mini-btn ${slot.muted ? 'active' : ''}" data-act="mute" title="Mute Slot">M</button>
        </div>
      `;

      row.addEventListener('dragover', (e) => { e.preventDefault(); row.classList.add('drag-over'); });
      row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
      row.addEventListener('drop', async (e) => {
        e.preventDefault();
        row.classList.remove('drag-over');
        const file = e.dataTransfer?.files?.[0];
        if (!file) return;
        try {
          await initAudio();
          const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
          state.slots[idx].buffer = decoded;
          state.slots[idx].revBuffer = null;
          state.slots[idx].name = file.name.toUpperCase();
          const info = analyzeAudioSample(decoded, idx);
          computeSlices(idx);
          renderSlots();
          renderSequencer();
          requestRedraw();
          toast(`SLOT ${idx + 1}: ${info.bpm} BPM (${info.bpmConf}%) · ${info.key} (${info.shift >= 0 ? '+' : ''}${info.shift}st)`);
        } catch (_) {
          toast('FAILED TO DECODE DROPPED AUDIO');
        }
      });

      row.addEventListener('mousedown', (e) => {
        if (e.target.closest('button')) return;
        if (state.selectedSlot !== idx) {
          state.selectedSlot = idx;
          viewSpring.active = false;
          state.slicerZoom = 1.0;
          state.slicerScroll = 0.0;
        }
        renderSlots();
        requestRedraw();
        if (slot.buffer && slot.slices.length) {
          startTendonDrag(e, idx, 0, SLOT_COLORS[idx]);
        }
      });

      row.addEventListener('click', (e) => {
        const act = e.target.dataset?.act;
        if (act === 'upload') {
          e.stopPropagation();
          const inp = document.getElementById('audio-file-input');
          inp.dataset.slot = idx;
          inp.click();
        } else if (act === 'mute') {
          e.stopPropagation();
          slot.muted = !slot.muted;
          renderSlots();
          requestRedraw();
        }
      });

      list.appendChild(row);
    });

    updateSlicerToolbar();
  }

  /* ==========================================================================
     13. SEQUENCER TIMELINE RENDERER & STEP REORDER / ACTIONS
     ========================================================================== */
  let dragStepIdx = null;
  let seqRenderPending = false;
  function scheduleSeqRender() {
    if (seqRenderPending) return;
    seqRenderPending = true;
    requestAnimationFrame(() => { seqRenderPending = false; renderSequencer(); });
  }

  function recalcStepTicks() {
    let t = 0;
    for (let i = 0; i < state.steps.length; i++) {
      state.steps[i].startTick = t;
      t += state.steps[i].span || 1;
    }
  }

  function renderPatternSelect() {
    const sel = document.getElementById('sel-pattern');
    if (!sel) return;
    const tpls = RHYTHM_TEMPLATES[state.patternLen] || RHYTHM_TEMPLATES[16];
    const opt = (t, idx) => `<option value="${idx}" ${idx === state.patternIdx ? 'selected' : ''}>${t.name}</option>`;
    const sl = [], rh = [];
    tpls.forEach((t, idx) => (t.type === 'SLICE' ? sl : rh).push(opt(t, idx)));
    sel.innerHTML = `<optgroup label="SLICE (REPEATING SLICE GROUPS)">${sl.join('')}</optgroup><optgroup label="RHYTHM (GRID ONLY)">${rh.join('')}</optgroup>`;
  }

  function highlightPlayingStep(idx) {
    document.querySelectorAll('#seq-grid .step-cell').forEach(el => {
      el.classList.toggle('playing', Number(el.dataset.step) === idx);
    });
  }

  function drawStepMiniWaveform(canvas, slotIdx, sliceIdx, color) {
    const slot = state.slots[slotIdx];
    if (!slot || !slot.buffer || !slot.slices.length) return;
    const sl = slot.slices[sliceIdx % slot.slices.length];
    const data = slot.buffer.getChannelData(0);
    const w = 120, h = 80;
    canvas.width = w; canvas.height = h;
    const c = canvas.getContext('2d');
    c.clearRect(0, 0, w, h);
    const span = Math.max(1, sl.end - sl.start);
    const step = Math.max(1, Math.floor(span / w));
    c.fillStyle = color + '44';
    c.beginPath();
    c.moveTo(0, h / 2);
    for (let x = 0; x < w; x++) {
      let max = 0; const base = sl.start + x * step;
      for (let j = 0; j < step; j += 4) { const v = Math.abs(data[base + j] || 0); if (v > max) max = v; }
      c.lineTo(x, h / 2 - max * (h * 0.44));
    }
    for (let x = w - 1; x >= 0; x--) {
      let max = 0; const base = sl.start + x * step;
      for (let j = 0; j < step; j += 4) { const v = Math.abs(data[base + j] || 0); if (v > max) max = v; }
      c.lineTo(x, h / 2 + max * (h * 0.44));
    }
    c.closePath();
    c.fill();
  }

  function renderSequencer() {
    const grid = document.getElementById('seq-grid');
    if (!grid) return;
    grid.classList.toggle('len-8', state.patternLen === 8);
    grid.innerHTML = '';

    for (let i = 0; i < state.steps.length; i++) {
      const step = state.steps[i];
      if (!step) continue;
      const ref = state.groupMap[step.groupId] || { slotIdx: 0, sliceIdx: 0 };
      const col = SLOT_COLORS[ref.slotIdx % SLOT_COLORS.length];
      const effGate = 1 - (1 - step.gate) * state.macros.gate;
      const curtainPct = Math.max(0, Math.min(92, (1 - effGate) * 100));
      const handleLeftPct = Math.max(10, Math.min(96, effGate * 100));
      const fiW = Math.round((step.fadeIn || 0) * 45);
      const foW = Math.round((step.fadeOut || 0) * 45);
      const volPct = Math.round((step.vol ?? 0.9) * 100);

      const cell = document.createElement('div');
      cell.className = `step-cell ${i === state.currentStep ? 'playing' : ''} ${step.isLocked ? 'locked' : ''} ${step.isEmpty ? 'empty' : ''}`;
      cell.dataset.step = i;
      cell.style.gridColumn = `span ${step.span || 1}`;

      const busColor = step.bus === 'B1' ? '#1E6BFF' : (step.bus === 'B2' ? '#6D4AFF' : '#111111');
      const pitchTxt = step.pitch === 0 ? '0st' : `${step.pitch > 0 ? '+' : ''}${step.pitch}st`;
      const panVal = step.pan || 0;
      const panTxt = panVal < -0.1 ? 'L' : (panVal > 0.1 ? 'R' : 'C');

      cell.innerHTML = `
        <div class="step-head mono" draggable="true" title="Drag header to reorder step (neighbor reflow)">
          <span>${String(i + 1).padStart(2, '0')}</span>
          <span style="opacity:0.75">G${step.groupId + 1}·${step.span}/16</span>
          <span data-act="lock" style="cursor:pointer;" title="Lock Step">${step.isLocked ? '🔒' : '🔓'}</span>
        </div>
        <div class="step-body">
          ${!step.isEmpty ? `<canvas class="step-wave-canvas"></canvas>` : ''}
          ${!step.isEmpty && (fiW > 2 || foW > 2) ? `
            <svg class="step-fade-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
              ${fiW > 2 ? `<polygon points="0,0 ${fiW},0 0,100" fill="rgba(17,17,17,0.16)" stroke="#111" stroke-width="1"/>` : ''}
              ${foW > 2 ? `<polygon points="${100 - foW},0 100,0 100,100" fill="rgba(17,17,17,0.16)" stroke="#111" stroke-width="1"/>` : ''}
            </svg>` : ''}
          ${!step.isEmpty ? `<div class="step-color-bar" style="background:${col}"></div>` : ''}
          ${!step.isEmpty ? `<div class="gate-curtain" style="width:${curtainPct}%"></div>` : ''}
          ${!step.isEmpty ? `<div class="gate-handle" data-act="gate" style="left:${handleLeftPct}%" title="Drag Gate (Cmd/Ctrl = Global)"></div>` : ''}
          ${!step.isEmpty ? `<div class="fade-handle" data-act="fade-in" style="left:${Math.max(8, fiW)}%" title="Drag Fade-In (Cmd/Ctrl = Global)">◢</div>` : ''}
          ${!step.isEmpty ? `<div class="fade-handle" data-act="fade-out" style="left:${Math.min(92, 100 - foW)}%" title="Drag Fade-Out (Cmd/Ctrl = Global)">◣</div>` : ''}
          <div class="step-info-mid mono">
            <div style="color:${step.isEmpty ? 'var(--ink-muted)' : col}">${step.isEmpty ? 'REST' : `S${ref.slotIdx + 1}.${ref.sliceIdx + 1}${step.rev ? ' ◀' : ''}`}</div>
            <div style="font-size:8px;color:var(--ink-muted)">${step.reps > 1 ? `${step.reps}× ` : ''}${step.pitch !== 0 ? pitchTxt : ''}</div>
          </div>
          <div class="step-controls">
            <button class="step-micro" data-act="shuf" title="Shuffle Slice">↻</button>
            <button class="step-micro ${step.isEmpty ? 'on' : ''}" data-act="empty" title="Toggle Rest">×</button>
            <button class="step-micro ${step.reps > 1 ? 'on' : ''}" data-act="reps" title="Cycle Repeats">${step.reps}×</button>
            <button class="step-micro ${step.pitch !== 0 ? 'on' : ''}" data-act="pitch" title="Drag Pitch (Cmd/Ctrl = Global)">${pitchTxt}</button>
            <button class="step-micro ${step.rev ? 'on' : ''}" data-act="rev" title="Reverse Slice">REV</button>
            <button class="step-micro ${panTxt !== 'C' ? 'on' : ''}" data-act="pan" title="Cycle Pan (L / C / R)">${panTxt}</button>
          </div>
        </div>
        <div class="step-foot mono">
          <span data-act="bus" style="cursor:pointer;color:${busColor};" title="Cycle Bus (DRY/B1/B2)">${step.bus}</span>
          <span data-act="vol" style="cursor:ns-resize;" title="Drag Step Volume (Cmd/Ctrl = Global)">V${volPct}</span>
        </div>
      `;

      const waveCv = cell.querySelector('.step-wave-canvas');
      if (waveCv) drawStepMiniWaveform(waveCv, ref.slotIdx, ref.sliceIdx, col);

      // Dynamic Neighbor Reflow: Drag Step Header to Reorder
      const head = cell.querySelector('.step-head');
      head.addEventListener('dragstart', (e) => {
        if (e.target.dataset?.act === 'lock') { e.preventDefault(); return; }
        dragStepIdx = i;
        cell.classList.add('step-dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      head.addEventListener('dragend', () => {
        dragStepIdx = null;
        cell.classList.remove('step-dragging');
      });
      cell.addEventListener('dragover', (e) => {
        if (dragStepIdx !== null && dragStepIdx !== i) {
          e.preventDefault();
          cell.classList.add('step-drag-over');
        }
      });
      cell.addEventListener('dragleave', () => cell.classList.remove('step-drag-over'));
      cell.addEventListener('drop', (e) => {
        cell.classList.remove('step-drag-over');
        if (dragStepIdx === null || dragStepIdx === i) return;
        e.preventDefault();
        pushUndo();
        const [moved] = state.steps.splice(dragStepIdx, 1);
        state.steps.splice(i, 0, moved);
        recalcStepTicks();
        dragStepIdx = null;
        renderSequencer();
        toast('STEPS REORDERED (NEIGHBORS REFLOWED)');
      });

      // Double-click step body to split step in half
      cell.querySelector('.step-body').addEventListener('dblclick', (e) => {
        if (e.target.closest('button') || e.target.dataset?.act) return;
        if (step.span < 2) return toast('MIN STEP LENGTH (1/16)');
        pushUndo();
        const halfA = Math.floor(step.span / 2);
        const halfB = step.span - halfA;
        step.span = halfA;
        const slotIdx = Math.floor(Math.random() * 4);
        const cnt = Math.max(1, state.slots[slotIdx].slices.length);
        const newG = state.groupMap.length;
        state.groupMap.push({ slotIdx, sliceIdx: Math.floor(Math.random() * cnt) });
        state.steps.splice(i + 1, 0, {
          ...step,
          startTick: step.startTick + halfA,
          span: halfB,
          groupId: newG,
          isLocked: false
        });
        recalcStepTicks();
        renderSequencer();
        toast('STEP SPLIT');
      });

      // Gate handle horizontal drag
      const gateHandle = cell.querySelector('[data-act="gate"]');
      if (gateHandle) {
        gateHandle.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          const startX = e.clientX, startGate = step.gate, isGlobal = e.metaKey || e.ctrlKey;
          const origGates = state.steps.map(s => s.gate);
          pushUndo();
          const onMove = (ev) => {
            const delta = (ev.clientX - startX) / 60;
            if (isGlobal) state.steps.forEach((s, idx) => { if (!s.isLocked) s.gate = Math.max(0.1, Math.min(1.0, origGates[idx] + delta)); });
            else step.gate = Math.max(0.1, Math.min(1.0, startGate + delta));
            scheduleSeqRender();
          };
          const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
          window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
        });
      }

      // Fade-In & Fade-Out drag
      ['fade-in', 'fade-out'].forEach(fType => {
        const fh = cell.querySelector(`[data-act="${fType}"]`);
        if (!fh) return;
        fh.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          const startX = e.clientX, isIn = fType === 'fade-in', isGlobal = e.metaKey || e.ctrlKey;
          const startVal = isIn ? (step.fadeIn || 0) : (step.fadeOut || 0);
          const origVals = state.steps.map(s => isIn ? (s.fadeIn || 0) : (s.fadeOut || 0));
          pushUndo();
          const onMove = (ev) => {
            const delta = ((ev.clientX - startX) / 55) * (isIn ? 1 : -1);
            if (isGlobal) {
              state.steps.forEach((s, idx) => {
                if (s.isLocked) return;
                const v = Math.max(0.02, Math.min(0.85, origVals[idx] + delta));
                if (isIn) s.fadeIn = v; else s.fadeOut = v;
              });
            } else {
              const v = Math.max(0.02, Math.min(0.85, startVal + delta));
              if (isIn) step.fadeIn = v; else step.fadeOut = v;
            }
            scheduleSeqRender();
          };
          const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
          window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
        });
      });

      // Per-step Volume vertical drag
      const volEl = cell.querySelector('[data-act="vol"]');
      if (volEl) {
        volEl.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          const startY = e.clientY, startVol = step.vol ?? 0.9, isGlobal = e.metaKey || e.ctrlKey;
          const origVols = state.steps.map(s => s.vol ?? 0.9);
          let dragged = false;
          const onMove = (ev) => {
            const delta = (startY - ev.clientY) / 80;
            if (!dragged && Math.abs(delta) > 0.02) { dragged = true; pushUndo(); }
            if (!dragged) return;
            if (isGlobal) state.steps.forEach((s, idx) => { if (!s.isLocked) s.vol = Math.max(0.05, Math.min(1.2, origVols[idx] + delta)); });
            else step.vol = Math.max(0.05, Math.min(1.2, startVol + delta));
            scheduleSeqRender();
          };
          const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
          window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
        });
        volEl.addEventListener('dblclick', (e) => {
          e.stopPropagation(); pushUndo(); step.vol = 0.9; renderSequencer();
        });
      }

      // Pitch vertical drag
      const pitchBtn = cell.querySelector('[data-act="pitch"]');
      if (pitchBtn) {
        pitchBtn.addEventListener('mousedown', (e) => {
          e.stopPropagation();
          const startY = e.clientY, startPitch = step.pitch, isGlobal = e.metaKey || e.ctrlKey;
          const origPitches = state.steps.map(s => s.pitch);
          let dragged = false;
          const onMove = (ev) => {
            const diff = Math.round((startY - ev.clientY) / 8);
            if (!dragged && Math.abs(diff) > 0) { dragged = true; pushUndo(); }
            if (!dragged) return;
            if (isGlobal) state.steps.forEach((s, idx) => { if (!s.isLocked) s.pitch = Math.max(-12, Math.min(12, origPitches[idx] + diff)); });
            else step.pitch = Math.max(-12, Math.min(12, startPitch + diff));
            scheduleSeqRender();
          };
          const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
          window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
        });
        pitchBtn.addEventListener('dblclick', (e) => { e.stopPropagation(); pushUndo(); step.pitch = 0; renderSequencer(); });
      }

      // Click actions
      cell.addEventListener('click', (e) => {
        const act = e.target.dataset?.act;
        if (!act || act === 'vol') return;
        e.stopPropagation();
        if (act === 'lock') { pushUndo(); step.isLocked = !step.isLocked; renderSequencer(); }
        else if (act === 'empty') { pushUndo(); step.isEmpty = !step.isEmpty; renderSequencer(); }
        else if (act === 'reps') { pushUndo(); step.reps = step.reps === 1 ? 2 : (step.reps === 2 ? 4 : 1); renderSequencer(); }
        else if (act === 'bus') { pushUndo(); step.bus = step.bus === 'DRY' ? 'B1' : (step.bus === 'B1' ? 'B2' : 'DRY'); renderSequencer(); }
        else if (act === 'rev') { pushUndo(); step.rev = !step.rev; renderSequencer(); }
        else if (act === 'pan') { pushUndo(); const cur = step.pan || 0; step.pan = cur < -0.1 ? 0 : (cur > 0.1 ? -0.75 : 0.75); renderSequencer(); }
        else if (act === 'shuf') {
          pushUndo();
          const slotIdx = Math.floor(Math.random() * 4);
          const cnt = Math.max(1, state.slots[slotIdx].slices.length);
          const sliceIdx = Math.floor(Math.random() * cnt);
          const newG = state.groupMap.length;
          state.groupMap.push({ slotIdx, sliceIdx });
          step.groupId = newG;
          step.isEmpty = false;
          renderSequencer();
          if (ctx && nodes) triggerSliceVoice(ctx, nodes, slotIdx, sliceIdx, ctx.currentTime, { bus: step.bus, vol: step.vol ?? 0.9, rev: !!step.rev, pan: step.pan || 0 });
        }
      });

      grid.appendChild(cell);
    }
  }

  function insertSqueezeStep() {
    let targetIdx = -1, bestSpan = 1;
    for (let i = 0; i < state.steps.length; i++) {
      if (!state.steps[i].isLocked && state.steps[i].span > bestSpan) {
        bestSpan = state.steps[i].span;
        targetIdx = i;
      }
    }
    if (targetIdx === -1) return toast('ALL STEPS AT 1/16 MIN LENGTH');
    pushUndo();
    const s = state.steps[targetIdx];
    const give = Math.max(1, Math.floor(s.span / 2));
    s.span -= give;
    const slotIdx = state.selectedSlot;
    const cnt = Math.max(1, state.slots[slotIdx].slices.length);
    const newG = state.groupMap.length;
    state.groupMap.push({ slotIdx, sliceIdx: Math.floor(Math.random() * cnt) });
    state.steps.splice(targetIdx + 1, 0, {
      ...s,
      startTick: s.startTick + s.span,
      span: give,
      groupId: newG,
      isLocked: false,
      isEmpty: false
    });
    recalcStepTicks();
    renderSequencer();
    toast('SQUEEZED NEW STEP');
  }

  function buildStepsFromTemplate(tpl, preserveLocked = false) {
    const prevSteps = state.steps;
    let tick = 0;
    return tpl.spans.map((span, i) => {
      const existing = preserveLocked && prevSteps[i] && prevSteps[i].isLocked ? prevSteps[i] : null;
      const startTick = tick;
      tick += span;
      if (existing) return { ...existing, startTick, span };
      return {
        startTick, span,
        groupId: tpl.groups[i % tpl.groups.length],
        isLocked: false, isEmpty: false,
        gate: 0.86, fadeIn: 0.04, fadeOut: 0.08, vol: 0.9,
        reps: (i === tpl.spans.length - 1 && Math.random() < 0.35) ? 2 : 1,
        pitch: 0, rev: false, pan: 0,
        bus: i % 4 === 2 ? 'B1' : (i % 5 === 4 ? 'B2' : 'DRY')
      };
    });
  }

  const USER_PRESETS_KEY = 'slice01_user_presets_v1';

  function loadUserPresetsFromStorage() {
    try {
      const raw = localStorage.getItem(USER_PRESETS_KEY);
      state.userPresets = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(state.userPresets)) state.userPresets = [];
    } catch (_) {
      state.userPresets = [];
    }
  }

  function persistUserPresets() {
    try { localStorage.setItem(USER_PRESETS_KEY, JSON.stringify(state.userPresets)); } catch (_) {}
  }

  function getAllPresets() {
    return [...PRESETS, ...state.userPresets];
  }

  function saveUserPreset() {
    const inp = document.getElementById('preset-save-name');
    const rawName = (inp?.value || '').trim().toUpperCase();
    const name = rawName || `USER GROOVE ${state.userPresets.length + 1}`;
    const saved = { ...buildPresetPayload(name), isUser: true };
    state.userPresets.push(saved);
    persistUserPresets();
    state.presetIdx = getAllPresets().length - 1;
    if (inp) inp.value = '';
    document.getElementById('preset-text').textContent = name;
    renderPresetList();
    toast(`SAVED USER PRESET: ${name}`);
  }

  function deleteUserPreset(userIdx) {
    if (userIdx < 0 || userIdx >= state.userPresets.length) return;
    const removed = state.userPresets.splice(userIdx, 1)[0];
    persistUserPresets();
    if (state.presetIdx >= getAllPresets().length) state.presetIdx = 0;
    renderPresetList();
    toast(`DELETED: ${removed.name}`);
  }

  function captureBankState() {
    return {
      patternLen: state.patternLen,
      groupMap: state.groupMap.map(m => ({ ...m })),
      steps: state.steps.map(s => ({ ...s }))
    };
  }

  function updateBankButtons() {
    const aBtn = document.getElementById('btn-bank-a');
    const bBtn = document.getElementById('btn-bank-b');
    const chBtn = document.getElementById('btn-chain-ab');
    if (aBtn) aBtn.classList.toggle('active', state.activeBank === 'A');
    if (bBtn) bBtn.classList.toggle('active', state.activeBank === 'B');
    if (chBtn) chBtn.classList.toggle('active', state.chainAB);
  }

  function switchBank(targetBank, fromChain = false) {
    if (targetBank !== 'A' && targetBank !== 'B') return;
    if (state.activeBank === targetBank && state.banks[targetBank]) return;
    state.banks[state.activeBank] = captureBankState();
    state.activeBank = targetBank;
    if (!state.banks[targetBank]) {
      // Auto-initialize Bank B as a variation of Bank A with a turnaround fill on the last step
      const clone = captureBankState();
      if (clone.steps.length) {
        const last = clone.steps[clone.steps.length - 1];
        last.reps = last.reps < 2 ? 2 : 4;
        last.rev = !last.rev;
      }
      state.banks[targetBank] = clone;
    }
    const data = state.banks[targetBank];
    state.patternLen = data.patternLen;
    state.groupMap = data.groupMap.map(m => ({ ...m }));
    state.steps = data.steps.map(s => ({ ...s }));
    document.getElementById('btn-len').textContent = `${state.patternLen} STP`;
    updateBankButtons();
    renderSequencer();
    if (!fromChain) toast(`BANK ${targetBank} ACTIVE`);
  }

  function copyActiveBankToOther() {
    const other = state.activeBank === 'A' ? 'B' : 'A';
    state.banks[state.activeBank] = captureBankState();
    state.banks[other] = captureBankState();
    toast(`COPIED BANK ${state.activeBank} → ${other}`);
  }

  function loadPreset(idx, withTear = true, presetObj = null) {
    if (withTear) pushUndo();
    const all = getAllPresets();
    if (!presetObj) state.presetIdx = ((idx % all.length) + all.length) % all.length;
    const p = presetObj || all[state.presetIdx];
    state.bpm = p.bpm || 140;
    if (!state.lenLocked) state.patternLen = p.len || 16;

    if (p.isUser) {
      let clean;
      try { clean = sanitizePreset(p); } catch (_) { toast('PRESET DATA INVALID'); return; }
      applyCleanPreset(clean);
    } else {
      state.macros.gate = p.gate;
      state.macros.nudge = p.nudge;
      state.macros.chance = p.chance;
      state.macros.tight = p.tight !== undefined ? p.tight : 0.08;
      state.macros.globalPitch = p.globalPitch !== undefined ? p.globalPitch : 0;
      state.swing = p.swing !== undefined ? p.swing : 50;
      state.humanize = p.humanize !== undefined ? p.humanize : 0;
      if (p.busSend) {
        state.busSend.bus1 = p.busSend.bus1;
        state.busSend.bus2 = p.busSend.bus2;
      }
      if (p.fxTweaks) {
        const mFilt = state.fx.master.find(f => f.type === 'FILTER');
        if (mFilt) {
          if (p.fxTweaks.masterFilter !== undefined) mFilt.p1 = p.fxTweaks.masterFilter;
          if (p.fxTweaks.masterRes !== undefined) mFilt.p2 = p.fxTweaks.masterRes;
        }
        const mDist = state.fx.master.find(f => f.type === 'DISTORTION');
        if (mDist && p.fxTweaks.masterDist !== undefined) mDist.p1 = p.fxTweaks.masterDist;
        const b1Glitch = state.fx.bus1.find(f => f.type === 'GLITCH');
        if (b1Glitch) {
          if (p.fxTweaks.b1GlitchProb !== undefined) b1Glitch.p1 = p.fxTweaks.b1GlitchProb;
          if (p.fxTweaks.b1GlitchMode !== undefined) b1Glitch.mode = p.fxTweaks.b1GlitchMode;
        }
        const b1Del = state.fx.bus1.find(f => f.type === 'DELAY');
        if (b1Del && p.fxTweaks.b1DelayFb !== undefined) b1Del.p2 = p.fxTweaks.b1DelayFb;
        const b2Shaper = state.fx.bus2.find(f => f.type === 'SHAPER');
        if (b2Shaper && p.fxTweaks.b2Shaper !== undefined) b2Shaper.p1 = p.fxTweaks.b2Shaper;
      }

      state.groupMap = p.map.map(m => ({ ...m }));
      const tpls = RHYTHM_TEMPLATES[state.patternLen] || RHYTHM_TEMPLATES[16];
      state.patternIdx = (p.tpl || 0) % tpls.length;
      const tpl = (p.spans && p.groups && state.patternLen === p.len)
        ? { spans: p.spans, groups: p.groups }
        : tpls[state.patternIdx];
      const maxG = Math.max(...tpl.groups);
      while (state.groupMap.length <= maxG) {
        const sIdx = state.groupMap.length % 4;
        state.groupMap.push({ slotIdx: sIdx, sliceIdx: state.groupMap.length % 8 });
      }
      state.steps = buildStepsFromTemplate(tpl, false);
      if (Array.isArray(p.stepTweaks)) {
        state.steps.forEach(s => { s.reps = 1; });
        p.stepTweaks.forEach((tw, i) => {
          if (state.steps[i] && tw) Object.assign(state.steps[i], tw);
        });
      }
    }

    // Sync sliders, audio nodes & Bank A/B
    const b1El = document.getElementById('bus1-send');
    const b2El = document.getElementById('bus2-send');
    if (b1El) b1El.value = Math.round(state.busSend.bus1 * 100);
    if (b2El) b2El.value = Math.round(state.busSend.bus2 * 100);
    if (nodes) {
      nodes.bus1Send.gain.value = state.busSend.bus1;
      nodes.bus2Send.gain.value = state.busSend.bus2;
    }
    const swEl = document.getElementById('swing-slider'), swVal = document.getElementById('swing-val');
    if (swEl) swEl.value = state.swing;
    if (swVal) swVal.textContent = `${state.swing}%`;
    const hmEl = document.getElementById('hum-slider'), hmVal = document.getElementById('hum-val');
    if (hmEl) hmEl.value = state.humanize;
    if (hmVal) hmVal.textContent = `${state.humanize}%`;

    if (!p.isUser) {
      state.activeBank = 'A';
      state.banks.A = captureBankState();
      state.banks.B = null;
    }
    updateBankButtons();

    document.getElementById('bpm-val').textContent = state.bpm;
    document.getElementById('btn-len').textContent = `${state.patternLen} STP`;
    renderPatternSelect();
    updateFooterStatus();
    syncFxParamsToAudio();
    clearStretchCache();
    if (withTear) triggerPresetTear(p.name);
    else document.getElementById('preset-text').textContent = p.name;

    renderMacros();
    renderFxRack();
    renderSequencer();
    renderPresetList();
  }

  function renderPresetList() {
    const grid = document.getElementById('preset-list-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const all = getAllPresets();
    all.forEach((p, idx) => {
      const btn = document.createElement('div');
      btn.className = `preset-item mono ${idx === state.presetIdx ? 'active' : ''}`;
      const glitchTag = p.isUser ? 'USER' : (p.fxTweaks?.b1GlitchProb > 0 ? p.fxTweaks.b1GlitchMode : 'CLEAN');
      const stepCnt = p.isUser ? (p.steps?.length || 16) : ((p.spans || []).length || p.len);
      btn.innerHTML = `
        <div class="preset-item-top">
          <span>${String(idx + 1).padStart(2, '0')} · ${escapeHtml(p.name)}</span>
          <span style="display:flex;align-items:center;gap:4px;">
            <span>${Number(p.bpm) || 0}B</span>
            ${p.isUser ? `<button type="button" class="preset-del" data-del="${idx - PRESETS.length}" title="Delete User Preset">×</button>` : ''}
          </span>
        </div>
        <div class="preset-item-meta">
          <span>${stepCnt} STP · ${Number(p.swing) > 50 ? p.swing + '% SW' : 'STRAIGHT'}</span>
          <span>${escapeHtml(glitchTag)}</span>
        </div>
      `;
      btn.addEventListener('click', (e) => {
        if (e.target.dataset?.del !== undefined) {
          e.stopPropagation();
          deleteUserPreset(Number(e.target.dataset.del));
          return;
        }
        loadPreset(idx, true);
      });
      grid.appendChild(btn);
    });
  }

  function togglePresetDrawer(forceOpen) {
    const drawer = document.getElementById('preset-drawer');
    const wrap = document.getElementById('preset-wrap');
    const caret = document.getElementById('preset-caret');
    if (!drawer || !wrap) return;
    const isOpen = forceOpen !== undefined ? forceOpen : !drawer.classList.contains('open');
    drawer.classList.toggle('open', isOpen);
    wrap.classList.toggle('open', isOpen);
    if (caret) caret.textContent = isOpen ? '▴' : '▾';
    if (isOpen) renderPresetList();
    requestRedraw();
  }

  function triggerPresetTear(newName) {
    const wrap = document.getElementById('preset-wrap'), txt = document.getElementById('preset-text');
    ['ps1', 'ps2', 'ps3'].forEach(id => document.getElementById(id).textContent = newName);
    wrap.classList.add('tearing');
    requestRedraw(110);
    setTimeout(() => { txt.textContent = newName; wrap.classList.remove('tearing'); requestRedraw(); }, 90);
  }

  function randomizeSlicesOnly(recordUndo = true) {
    if (recordUndo) pushUndo();
    const lockedGroups = new Set();
    state.steps.forEach(s => { if (s.isLocked) lockedGroups.add(s.groupId); });
    state.groupMap.forEach((ref, gId) => {
      if (lockedGroups.has(gId)) return;
      const slotIdx = Math.floor(Math.random() * 4);
      const count = Math.max(1, state.slots[slotIdx].slices.length);
      state.groupMap[gId] = { slotIdx, sliceIdx: Math.floor(Math.random() * count) };
    });
    renderSequencer();
  }

  function randomizePatternOnly(recordUndo = true) {
    if (recordUndo) pushUndo();
    const tpls = RHYTHM_TEMPLATES[state.patternLen] || RHYTHM_TEMPLATES[16];
    state.patternIdx = Math.floor(Math.random() * tpls.length);
    const tpl = tpls[state.patternIdx];
    const maxG = Math.max(...tpl.groups);
    while (state.groupMap.length <= maxG) {
      const slotIdx = Math.floor(Math.random() * 4);
      const cnt = Math.max(1, state.slots[slotIdx].slices.length);
      state.groupMap.push({ slotIdx, sliceIdx: Math.floor(Math.random() * cnt) });
    }
    state.steps = buildStepsFromTemplate(tpl, true);
    renderPatternSelect();
    renderSequencer();
  }

  function randomizeAll() {
    pushUndo();
    triggerPresetTear('RAND // ' + Math.floor(100 + Math.random() * 899));
    randomizePatternOnly(false);
    randomizeSlicesOnly(false);
    state.steps.forEach(s => {
      if (s.isLocked) return;
      s.gate = 0.55 + Math.random() * 0.45;
      s.bus = ['DRY', 'DRY', 'B1', 'B2'][Math.floor(Math.random() * 4)];
    });
    renderSequencer();
  }

  /* ==========================================================================
     14. 6 TACTILE ROTARY MACROS
     ========================================================================== */
  const MACRO_DEFS = [
    { key: 'gate', label: 'GATE', min: 0, max: 1, fmt: v => `${Math.round(v * 100)}%`, def: 0.78 },
    { key: 'nudge', label: 'NUDGE', min: 0, max: 1, fmt: v => `${Math.round(v * 100)}%`, def: 0.12, glitchHigh: true },
    { key: 'chance', label: 'CHANCE', min: 0, max: 1, fmt: v => `${Math.round(v * 100)}%`, def: 0.96 },
    { key: 'tight', label: 'TIGHT', min: 0, max: 1, fmt: v => `${Math.round(v * 100)}%`, def: 0.15 },
    { key: 'randPitch', label: 'RAND PITCH', min: 0, max: 1, fmt: v => `${Math.round(v * 100)}%`, def: 0.20, modulated: true },
    { key: 'globalPitch', label: 'GLOBAL ST', min: -12, max: 12, fmt: v => `${v >= 0 ? '+' : ''}${Math.round(v)} st`, def: 0 }
  ];

  function renderMacros() {
    const grid = document.getElementById('macros-grid');
    grid.innerHTML = '';
    MACRO_DEFS.forEach(m => {
      const val = state.macros[m.key];
      const norm = (val - m.min) / (m.max - m.min);
      const deg = -135 + norm * 270;
      const cell = document.createElement('div');
      cell.className = 'knob-cell';
      const artifact = m.glitchHigh && norm > 0.5;
      cell.innerHTML = `
        <div class="knob-wrap ${m.modulated && norm > 0.05 ? 'modulated' : ''}" data-key="${m.key}">
          <div class="knob-halo"></div>
          <svg width="42" height="42" viewBox="0 0 42 42">
            <circle cx="21" cy="21" r="17" fill="none" stroke="#111111" stroke-width="1.5" stroke-dasharray="2 2" opacity="0.35"/>
            <circle cx="21" cy="21" r="14" fill="#EAE7E0" stroke="#111111" stroke-width="1.5"/>
            <line x1="21" y1="21" x2="21" y2="9" stroke="#111111" stroke-width="2" transform="rotate(${deg} 21 21)"/>
          </svg>
        </div>
        <div class="knob-label mono ${artifact ? 'artifact' : ''}">${m.label}</div>
        <div class="knob-val mono">${m.fmt(val)}</div>
      `;
      const wrap = cell.querySelector('.knob-wrap');
      const needle = cell.querySelector('line');
      const valEl = cell.querySelector('.knob-val');
      const labEl = cell.querySelector('.knob-label');
      const paint = () => {                       // in-place update: no DOM rebuild, no lost drag target
        const v = state.macros[m.key];
        const nr = (v - m.min) / (m.max - m.min);
        needle.setAttribute('transform', `rotate(${-135 + nr * 270} 21 21)`);
        valEl.textContent = m.fmt(v);
        wrap.classList.toggle('modulated', !!(m.modulated && nr > 0.05));
        labEl.classList.toggle('artifact', !!(m.glitchHigh && nr > 0.5));
      };
      wrap.addEventListener('dblclick', () => { state.macros[m.key] = m.def; paint(); if (m.key === 'gate') renderSequencer(); });
      wrap.addEventListener('mousedown', (e) => {
        const startY = e.clientY, startVal = state.macros[m.key], range = m.max - m.min;
        let pending = null, raf = 0;
        const apply = () => {
          raf = 0;
          if (!pending) return;
          const ev = pending; pending = null;
          const sens = ev.shiftKey ? 400 : (window.matchMedia('(pointer: coarse)').matches ? 170 : 120);
          let next = Math.max(m.min, Math.min(m.max, startVal + ((startY - ev.clientY) / sens) * range));
          state.macros[m.key] = m.key === 'globalPitch' ? Math.round(next) : next;
          paint();
          if (m.key === 'gate') scheduleSeqRender();
        };
        const onMove = (ev) => { pending = { clientY: ev.clientY, shiftKey: ev.shiftKey }; if (!raf) raf = requestAnimationFrame(apply); };
        const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); if (raf) { cancelAnimationFrame(raf); apply(); } };
        window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
      });
      grid.appendChild(cell);
    });
  }

  /* ==========================================================================
     15. FX RACKS (BUS 1, BUS 2, MASTER — AD2 + 4-MODE GLITCH + DRAG REORDER)
     ========================================================================== */
  function syncFxParamsToAudio() {
    if (!nodes || !ctx) return;
    const now = ctx.currentTime;

    const b1Del = state.fx.bus1.find(f => f.type === 'DELAY' && !f.bypassed);
    if (b1Del) {
      const dTime = (60 / state.bpm) * (0.25 + b1Del.p1 * 0.75);
      nodes.b1DelayL.delayTime.setTargetAtTime(dTime, now, 0.02);
      nodes.b1DelayR.delayTime.setTargetAtTime(dTime * 1.5, now, 0.02);
      nodes.b1FbL.gain.setTargetAtTime(b1Del.p2 * 0.78, now, 0.02);
      nodes.b1FbR.gain.setTargetAtTime(b1Del.p2 * 0.78, now, 0.02);
    } else {
      nodes.b1FbL.gain.setTargetAtTime(0, now, 0.02);
      nodes.b1FbR.gain.setTargetAtTime(0, now, 0.02);
    }

    const b2Filt = state.fx.bus2.find(f => f.type === 'FILTER' && !f.bypassed);
    if (b2Filt) {
      nodes.b2Filt.frequency.setTargetAtTime(180 * Math.pow(90, b2Filt.p1), now, 0.02);
      nodes.b2Filt.Q.setTargetAtTime(0.7 + b2Filt.p2 * 10, now, 0.02);
    } else {
      nodes.b2Filt.frequency.setTargetAtTime(16000, now, 0.02);
    }

    const mFilt = state.fx.master.find(f => f.type === 'FILTER' && !f.bypassed);
    if (mFilt) {
      nodes.mFilt.type = mFilt.mode === 'HP' ? 'highpass' : (mFilt.mode === 'BP' ? 'bandpass' : 'lowpass');
      nodes.mFilt.frequency.setTargetAtTime(120 * Math.pow(150, mFilt.p1), now, 0.02);
      nodes.mFilt.Q.setTargetAtTime(0.7 + mFilt.p2 * 14, now, 0.02);
    } else {
      nodes.mFilt.frequency.setTargetAtTime(19000, now, 0.02);
    }

    const mDist = state.fx.master.find(f => f.type === 'DISTORTION' && !f.bypassed);
    nodes.mShaper.curve = makeDistortionCurve(mDist ? mDist.p1 * 32 : 0, mDist ? mDist.mode : 'AD2');

    const postRackDsp = (dspNode, rack) => {
      if (!dspNode || !dspNode.port) return;
      dspNode.port.postMessage(buildRackDspParams(rack));
    };

    postRackDsp(nodes.bus1DspNode, state.fx.bus1);
    postRackDsp(nodes.bus2DspNode, state.fx.bus2);
    postRackDsp(nodes.masterDspNode, state.fx.master);
  }

  function buildRackDspParams(rack) {
      const ottFx = rack.find(f => f.type === 'OTT' && !f.bypassed);
      const shaperFx = rack.find(f => f.type === 'SHAPER' && !f.bypassed);
      const glitchFx = rack.find(f => f.type === 'GLITCH' && !f.bypassed);
      const grainsFx = rack.find(f => f.type === 'GRAINS' && !f.bypassed);
      const distFx = rack.find(f => f.type === 'DISTORTION' && !f.bypassed);
      return {
        ottDepth: ottFx ? ottFx.p1 : 0,
        shaperDepth: shaperFx ? shaperFx.p1 : 0,
        glitchProb: glitchFx ? glitchFx.p1 : 0,
        glitchMode: glitchFx ? glitchFx.mode : 'STUTTER',
        distDrive: distFx ? distFx.p1 : 0,
        distMix: distFx ? distFx.p2 : 0,
        distMode: distFx ? distFx.mode : 'AD2',
        grainsDens: grainsFx ? grainsFx.p1 : 0,
        grainsSize: grainsFx ? grainsFx.p2 : 0.5,
        bpm: state.bpm
      };
  }

  const FX_MODES = {
    DELAY: ['PINGPONG', 'TAPE', 'DIGITAL'],
    REVERB: ['SHIMMER', 'HALL', 'PLATE'],
    DISTORTION: ['AD2', 'SOFT', 'HARD', 'FUZZ', 'FOLD', 'CRUNCH', 'BITCRUSH'],
    OTT: ['PUNCH', 'SMOOTH', 'UPWARD'],
    FILTER: ['LP', 'BP', 'HP'],
    GLITCH: ['STUTTER', 'REVERSE', 'DROP', 'OCTAVE'],
    GRAINS: ['OCT+', 'SPRAY', 'CLOUD'],
    SHAPER: ['1/4', '1/8', 'SIDECH']
  };
  const FX_LABELS = {
    DELAY: ['TIME', 'FDBK'], REVERB: ['DECAY', 'DAMP'], DISTORTION: ['DRIVE', 'MIX'],
    OTT: ['AMT', 'TIME'], FILTER: ['CUTOFF', 'RES'], GLITCH: ['PROB', 'RATE'],
    GRAINS: ['DENS', 'SIZE'], SHAPER: ['DEPTH', 'CURVE']
  };

  let dragFxIdx = null;

  function renderFxRack() {
    const grid = document.getElementById('fx-rack-grid');
    const desc = document.getElementById('fx-bus-desc');
    const rack = state.fx[state.activeFxBus];
    const busTitles = {
      bus1: 'SEND 1 → PING-PONG DELAY / 4-MODE GLITCH (DRAG CARDS TO REORDER)',
      bus2: 'SEND 2 → SHIMMER REVERB / LR4 OTT / SHAPER',
      master: 'MASTER → LR4 OTT / 64-BIT AD2 SAT / 4× TRUE-PEAK LIMITER'
    };
    desc.textContent = busTitles[state.activeFxBus] || '';
    grid.innerHTML = '';

    rack.forEach((fx, idx) => {
      const card = document.createElement('div');
      card.className = `fx-card ${fx.bypassed ? 'bypassed' : ''}`;
      card.draggable = true;
      const [l1, l2] = FX_LABELS[fx.type] || ['P1', 'P2'];
      const modes = FX_MODES[fx.type] || ['STD'];
      const typeOpts = FX_TYPES.map(t => `<option value="${t}" ${t === fx.type ? 'selected' : ''}>${t}</option>`).join('');
      const modeOpts = modes.map(m => `<option value="${m}" ${m === fx.mode ? 'selected' : ''}>${m}</option>`).join('');

      card.innerHTML = `
        <div class="fx-card-top mono" title="Drag card header to reorder FX chain">
          <select class="select-clinical" data-act="type" style="height:18px;font-size:9px;padding:0 3px;">${typeOpts}</select>
          <div style="display:flex;gap:2px;">
            <button class="mini-btn" data-act="left" ${idx === 0 ? 'disabled' : ''}>◀</button>
            <button class="mini-btn" data-act="right" ${idx === 3 ? 'disabled' : ''}>▶</button>
            <button class="mini-btn ${!fx.bypassed ? 'active' : ''}" data-act="bypass">${fx.bypassed ? 'OFF' : 'ON'}</button>
          </div>
        </div>
        <div class="fx-param-row mono">
          <span>MODE</span>
          <select class="select-clinical" data-act="mode" style="height:17px;font-size:8px;padding:0 3px;">${modeOpts}</select>
        </div>
        <div class="fx-param-row mono">
          <span>${l1}</span>
          <input type="range" class="fx-slider" data-act="p1" min="0" max="100" value="${Math.round(fx.p1 * 100)}" />
        </div>
        <div class="fx-param-row mono">
          <span>${l2}</span>
          <input type="range" class="fx-slider" data-act="p2" min="0" max="100" value="${Math.round(fx.p2 * 100)}" />
        </div>
        ${fx.type === 'FILTER' ? `<canvas class="filter-mist-canvas" data-fx-idx="${idx}"></canvas>` : ''}
      `;

      card.addEventListener('mousedown', (e) => {
        card.draggable = !e.target.closest('input, select, button');
      });
      card.addEventListener('dragstart', () => { dragFxIdx = idx; card.classList.add('dragging'); });
      card.addEventListener('dragend', () => { dragFxIdx = null; card.classList.remove('dragging'); });
      card.addEventListener('dragover', (e) => { if (dragFxIdx !== null && dragFxIdx !== idx) { e.preventDefault(); card.classList.add('drag-target'); } });
      card.addEventListener('dragleave', () => card.classList.remove('drag-target'));
      card.addEventListener('drop', (e) => {
        e.preventDefault(); card.classList.remove('drag-target');
        if (dragFxIdx === null || dragFxIdx === idx) return;
        const [moved] = rack.splice(dragFxIdx, 1);
        rack.splice(idx, 0, moved);
        dragFxIdx = null;
        renderFxRack();
        syncFxParamsToAudio();
        requestRedraw();
      });

      card.addEventListener('change', (e) => {
        const act = e.target.dataset?.act;
        if (act === 'type') { fx.type = e.target.value; fx.mode = (FX_MODES[fx.type] || ['STD'])[0]; renderFxRack(); syncFxParamsToAudio(); requestRedraw(); }
        else if (act === 'mode') { fx.mode = e.target.value; syncFxParamsToAudio(); requestRedraw(); }
      });
      card.addEventListener('input', (e) => {
        const act = e.target.dataset?.act;
        if (act === 'p1') { fx.p1 = Number(e.target.value) / 100; syncFxParamsToAudio(); requestRedraw(); }
        if (act === 'p2') { fx.p2 = Number(e.target.value) / 100; syncFxParamsToAudio(); requestRedraw(); }
      });
      card.addEventListener('click', (e) => {
        const act = e.target.dataset?.act;
        if (act === 'bypass') { fx.bypassed = !fx.bypassed; renderFxRack(); syncFxParamsToAudio(); requestRedraw(); }
        else if (act === 'left' && idx > 0) { [rack[idx - 1], rack[idx]] = [rack[idx], rack[idx - 1]]; renderFxRack(); syncFxParamsToAudio(); requestRedraw(); }
        else if (act === 'right' && idx < rack.length - 1) { [rack[idx + 1], rack[idx]] = [rack[idx], rack[idx + 1]]; renderFxRack(); syncFxParamsToAudio(); requestRedraw(); }
      });

      grid.appendChild(card);
    });
  }

  /* ==========================================================================
     16. MIDI C1–B4 SLICE KEYBOARD
     ========================================================================== */
  const KEY_BINDINGS = ['z','s','x','d','c','v','g','b','h','n','j','m','q','2','w','3','e','r','5','t','6','y','7','u'];
  const NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

  function initMidiMap() {
    state.midiMap = [];
    for (let i = 0; i < 24; i++) {
      const slotIdx = Math.floor(i / 6) % 4;
      const count = Math.max(1, state.slots[slotIdx].slices.length);
      state.midiMap.push({ slotIdx, sliceIdx: i % count });
    }
    renderMidiKeys();
  }

  function renderMidiKeys() {
    const wrap = document.getElementById('midi-keys');
    if (!wrap) return;
    wrap.innerHTML = '';
    state.midiMap.forEach((ref, i) => {
      const noteName = NOTE_NAMES[i % 12], oct = 1 + Math.floor(i / 12);
      const keyEl = document.createElement('div');
      keyEl.className = `midi-key mono ${noteName.includes('#') ? 'black' : ''}`;
      keyEl.dataset.idx = i;
      keyEl.innerHTML = `
        <span style="color:${SLOT_COLORS[ref.slotIdx]}">S${ref.slotIdx + 1}.${ref.sliceIdx + 1}</span>
        <span>${noteName}${oct}</span>
        <span style="opacity:0.55">${(KEY_BINDINGS[i] || '').toUpperCase()}</span>
      `;
      keyEl.addEventListener('mousedown', () => triggerMidiKey(i));
      wrap.appendChild(keyEl);
    });
  }

  async function triggerMidiKey(idx) {
    const ref = state.midiMap[idx];
    if (!ref) return;
    await initAudio();
    triggerSliceVoice(ctx, nodes, ref.slotIdx, ref.sliceIdx, ctx.currentTime, { bus: 'DRY' });
    requestRedraw();
    const el = document.querySelector(`.midi-key[data-idx="${idx}"]`);
    if (el) { el.classList.add('pressed'); setTimeout(() => el.classList.remove('pressed'), 120); }
  }

  /* ==========================================================================
     17. ELASTIC ORGANIC TENDON DRAG-AND-DROP
     ========================================================================== */
  function startTendonDrag(e, slotIdx, sliceIdx, color) {
    const startX = e.clientX, startY = e.clientY;
    let moved = false;
    const svg = document.getElementById('tendon-svg');

    const onMove = (ev) => {
      if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 8) return;
      moved = true; state.dragTendon = true; requestRedraw();
      const mx = (startX + ev.clientX) * 0.5, my = (startY + ev.clientY) * 0.5 + 32;
      svg.innerHTML = `
        <path d="M ${startX} ${startY} Q ${mx} ${my} ${ev.clientX} ${ev.clientY}"
              fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
        <circle cx="${ev.clientX}" cy="${ev.clientY}" r="5" fill="#111111" stroke="${color}" stroke-width="2"/>
      `;
    };

    const onUp = (ev) => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      svg.innerHTML = ''; state.dragTendon = false;
      if (!moved) return;

      const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.step-cell');
      if (el) {
        const sIdx = Number(el.dataset.step);
        pushUndo();
        const newG = state.groupMap.length;
        state.groupMap.push({ slotIdx, sliceIdx });
        state.steps[sIdx].groupId = newG;
        state.steps[sIdx].isEmpty = false;
        renderSequencer();
        requestRedraw(80);
        const freshEl = document.querySelector(`.step-cell[data-step="${sIdx}"]`);
        if (freshEl) { freshEl.classList.add('drop-snap'); setTimeout(() => freshEl.classList.remove('drop-snap'), 400); }
        tick(12);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  /* ==========================================================================
     18. ZERO-IDLE SETTLING CANVAS RENDERERS (NO DISTRACTING PARTICLES)
     ========================================================================== */
  const slicerCanvas = document.getElementById('slicer-canvas');
  const sCtx = slicerCanvas.getContext('2d');
  let animTime = 0;
  let rafId = null;
  let needsCanvasRedraw = true;
  let lastFrameTs = 0;

  function requestRedraw(glitchMs = 0) {
    needsCanvasRedraw = true;
    if (glitchMs > state.glitchTimerMs) state.glitchTimerMs = glitchMs;
    if (rafId === null) {
      lastFrameTs = 0;
      rafId = requestAnimationFrame(animate);
    }
  }

  function getSlicerViewport(totalLen) {
    const viewSpan = totalLen / state.slicerZoom;
    const maxScroll = Math.max(0, 1 - 1 / state.slicerZoom);
    state.slicerScroll = Math.max(0, Math.min(maxScroll, state.slicerScroll));
    const viewStart = state.slicerScroll * totalLen;
    return { viewStart, viewSpan };
  }

  function drawSlicerCanvas() {
    const rect = slicerCanvas.parentElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.floor(rect.width), h = Math.floor(rect.height);
    if (slicerCanvas.width !== Math.round(w * dpr) || slicerCanvas.height !== Math.round(h * dpr)) {
      slicerCanvas.width = Math.round(w * dpr);
      slicerCanvas.height = Math.round(h * dpr);
    }
    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sCtx.clearRect(0, 0, w, h);
    const slot = state.slots[state.selectedSlot];
    const col = SLOT_COLORS[state.selectedSlot];

    if (!slot.buffer || slot.muted) {
      sCtx.fillStyle = '#EAE7E0'; sCtx.fillRect(0, 0, w, h);
      sCtx.strokeStyle = 'rgba(17,17,17,0.08)';
      sCtx.beginPath(); sCtx.moveTo(0, h / 2); sCtx.lineTo(w, h / 2); sCtx.stroke();
      sCtx.fillStyle = '#6E6B65'; sCtx.font = 'bold 11px monospace';
      sCtx.fillText(slot.muted ? 'SLOT MUTED // DEAD CHANNEL' : 'CLICK PLAY OR DROP AUDIO TO INITIALIZE', 14, h / 2 - 6);
      return;
    }

    const data = slot.buffer.getChannelData(0);
    const { viewStart, viewSpan } = getSlicerViewport(data.length);
    const samplesPerPx = Math.max(1, Math.floor(viewSpan / w));

    const grad = sCtx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, col + '38');
    grad.addColorStop(0.5, col + '99');
    grad.addColorStop(1, col + '22');
    sCtx.fillStyle = grad;
    sCtx.beginPath();
    sCtx.moveTo(0, h / 2);
    for (let x = 0; x < w; x++) {
      let max = 0;
      const base = Math.floor(viewStart + (x / w) * viewSpan);
      const stride = Math.max(1, Math.floor(samplesPerPx / 8));
      for (let j = 0; j < samplesPerPx; j += stride) {
        const v = Math.abs(data[base + j] || 0);
        if (v > max) max = v;
      }
      sCtx.lineTo(x, h / 2 - max * (h * 0.44));
    }
    for (let x = w - 1; x >= 0; x--) {
      let max = 0;
      const base = Math.floor(viewStart + (x / w) * viewSpan);
      const stride = Math.max(1, Math.floor(samplesPerPx / 8));
      for (let j = 0; j < samplesPerPx; j += stride) {
        const v = Math.abs(data[base + j] || 0);
        if (v > max) max = v;
      }
      sCtx.lineTo(x, h / 2 + max * (h * 0.44));
    }
    sCtx.closePath();
    sCtx.fill();

    // Clean Clinical Slice Markers (no distracting particles; clear numbered badges & hover handle)
    sCtx.font = 'bold 9px monospace';
    slot.slices.forEach((sl, idx) => {
      const x = ((sl.start - viewStart) / viewSpan) * w;
      if (x < -12 || x > w + 12) return;
      const isHovered = idx === state.hoveredMarker;
      sCtx.strokeStyle = isHovered ? '#00E5FF' : 'rgba(17,17,17,0.8)';
      sCtx.lineWidth = isHovered ? 2.5 : 1;
      sCtx.beginPath();
      sCtx.moveTo(x, 0); sCtx.lineTo(x, h);
      sCtx.stroke();

      // Top grab tab badge
      const badgeW = idx >= 9 ? 16 : 12;
      sCtx.fillStyle = isHovered ? '#00E5FF' : '#111111';
      sCtx.fillRect(x, 0, badgeW, 13);
      sCtx.fillStyle = isHovered ? '#111111' : '#F3F1EC';
      sCtx.fillText(String(idx + 1), x + 3, 10);
    });

    // Zoom Scrollbar Indicator
    if (state.slicerZoom > 1.01) {
      const barW = Math.max(24, w / state.slicerZoom);
      const barX = state.slicerScroll * w;
      sCtx.fillStyle = 'rgba(17,17,17,0.65)';
      sCtx.fillRect(barX, h - 4, barW, 4);
    }

    // Precision Red Playhead
    if (slicerPlayhead.active && slicerPlayhead.slot === state.selectedSlot && ctx) {
      const elapsed = ctx.currentTime - slicerPlayhead.startTime;
      if (elapsed >= 0 && elapsed <= slicerPlayhead.dur) {
        const frac = elapsed / slicerPlayhead.dur;
        const curSample = slicerPlayhead.pos + (slicerPlayhead.end - slicerPlayhead.pos) * frac;
        const px = ((curSample - viewStart) / viewSpan) * w;
        if (px >= 0 && px <= w) {
          sCtx.strokeStyle = '#FF1E3C';
          sCtx.lineWidth = 2;
          sCtx.beginPath();
          sCtx.moveTo(px, 0); sCtx.lineTo(px, h);
          sCtx.stroke();
        }
      }
    }
  }

  function drawFilterMists() {
    document.querySelectorAll('.filter-mist-canvas').forEach(cv => {
      const idx = Number(cv.dataset.fxIdx);
      const fx = state.fx[state.activeFxBus][idx];
      if (!fx) return;
      const cw = cv.clientWidth || 160, ch = cv.clientHeight || 46;
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      const w = cv.width, h = cv.height, fctx = cv.getContext('2d');
      fctx.clearRect(0, 0, w, h);

      const cutX = fx.p1 * w, resH = fx.p2 * (h * 0.65);
      const grad = fctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(232, 69, 30, 0.55)');
      grad.addColorStop(1, 'rgba(232, 69, 30, 0.05)');
      fctx.fillStyle = grad;
      fctx.beginPath();
      fctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 3) {
        const dist = (x - cutX) / 22;
        let y = h * 0.55;
        if (fx.mode === 'HP') { if (x < cutX) y = h * 0.55 + Math.min(h * 0.45, (cutX - x) * 0.65); }
        else if (fx.mode === 'BP') y = h * 0.55 + Math.min(h * 0.45, Math.abs(x - cutX) * 0.55);
        else { if (x > cutX) y = h * 0.55 + Math.min(h * 0.45, (x - cutX) * 0.65); }
        const peak = Math.exp(-dist * dist) * resH;
        fctx.lineTo(x, Math.max(4, y - peak));
      }
      fctx.lineTo(w, h);
      fctx.closePath();
      fctx.fill();
      fctx.strokeStyle = '#E8451E'; fctx.lineWidth = 1.5; fctx.stroke();
    });
  }

  const meterLevels = { dry: 0, b1: 0, b2: 0, out: 0 };
  const meterBuf = new Uint8Array(128);

  function drawLiquidMeters(t) {
    const pairs = [
      ['dry', 'm-dry', 'db-dry', nodes?.anDry, '#111111'],
      ['b1',  'm-b1',  'db-b1',  nodes?.anB1,  '#1E6BFF'],
      ['b2',  'm-b2',  'db-b2',  nodes?.anB2,  '#6D4AFF'],
      ['out', 'm-out', 'db-out', nodes?.anOut, '#1F8A4C']
    ];
    let anyActive = false;
    pairs.forEach(([key, cId, dbId, analyser, color]) => {
      let target = 0;
      if (analyser && (state.playing || (slicerPlayhead.active && ctx && ctx.currentTime - slicerPlayhead.startTime <= slicerPlayhead.dur + 0.3))) {
        analyser.getByteTimeDomainData(meterBuf);
        let peak = 0;
        for (let i = 0; i < meterBuf.length; i++) {
          const v = Math.abs((meterBuf[i] - 128) / 128);
          if (v > peak) peak = v;
        }
        target = Math.min(1, peak * 1.35);
      }
      meterLevels[key] = meterLevels[key] * 0.80 + target * 0.20;
      if (meterLevels[key] < 0.002 && target === 0) meterLevels[key] = 0;
      const lvl = meterLevels[key];
      if (lvl > 0.002) anyActive = true;

      const cv = document.getElementById(cId);
      const cw = cv.clientWidth || 110, ch = cv.clientHeight || 22;
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      const mctx = cv.getContext('2d');
      mctx.clearRect(0, 0, cw, ch);

      if (lvl > 0.005) {
        const fillW = lvl * cw;
        mctx.fillStyle = color + '33';
        mctx.beginPath();
        mctx.moveTo(0, ch); mctx.lineTo(0, 0);
        for (let y = 0; y <= ch; y += 2) {
          const wave = Math.sin(t * 9 + y * 0.35) * 2.0 * lvl;
          mctx.lineTo(Math.max(0, Math.min(cw, fillW + wave)), y);
        }
        mctx.lineTo(0, ch); mctx.closePath(); mctx.fill();
      }

      const dbEl = document.getElementById(dbId);
      if (lvl < 0.005) { dbEl.textContent = '-∞'; dbEl.classList.remove('clipping'); }
      else {
        const db = (20 * Math.log10(lvl)).toFixed(1);
        dbEl.textContent = `${db}dB`;
        dbEl.classList.toggle('clipping', lvl > 0.94);
      }
    });
    return anyActive;
  }

  function updateCpuMeter(t, settled = false) {
    const tri = document.getElementById('cpu-tri'), valEl = document.getElementById('cpu-val');
    if (!tri || !valEl) return;
    if (settled) {
      valEl.textContent = 'IDLE';
      tri.classList.remove('flicker');
      valEl.classList.remove('aberration');
      return;
    }
    const activeFxCount = [...state.fx.bus1, ...state.fx.bus2, ...state.fx.master].filter(f => !f.bypassed).length;
    const baseLoad = state.playing ? (28 + activeFxCount * 3.2 + state.macros.nudge * 10) : 10;
    const cpu = Math.max(6, Math.min(92, Math.round(baseLoad + Math.sin(t * 2.1) * 3)));
    valEl.textContent = `CPU ${cpu}%`;
    tri.classList.toggle('flicker', cpu >= 70 && Math.random() < 0.45);
    valEl.classList.toggle('aberration', cpu >= 85);
  }

  function drainUiStepQueue() {
    if (!ctx || !uiStepQueue.length) return;
    const now = ctx.currentTime;
    let latest = -1;
    while (uiStepQueue.length && uiStepQueue[0].time <= now + 0.008) {
      latest = uiStepQueue.shift().stepIdx;
    }
    if (latest !== -1 && latest !== state.currentStep) {
      state.currentStep = latest;
      highlightPlayingStep(latest);
    }
  }

  // True Idle-Settling Render Loop (0% GPU/CPU when settled)
  function animate(nowTs = 0) {
    const dt = lastFrameTs ? Math.min(0.05, (nowTs - lastFrameTs) / 1000) : 0.016;
    lastFrameTs = nowTs;
    if (state.glitchTimerMs > 0) state.glitchTimerMs = Math.max(0, state.glitchTimerMs - dt * 1000);

    drainUiStepQueue();
    animTime += dt;
    drawSlicerCanvas();
    drawFilterMists();
    const metersMoving = drawLiquidMeters(animTime);

    const previewActive = slicerPlayhead.active && ctx && (ctx.currentTime - slicerPlayhead.startTime <= slicerPlayhead.dur + 0.05);
    if (!previewActive && slicerPlayhead.active && !state.playing) slicerPlayhead.active = false;

    const keepRunning = state.playing || state.dragTendon || state.glitchTimerMs > 0 || previewActive || metersMoving || needsCanvasRedraw;
    needsCanvasRedraw = false;

    if (keepRunning) {
      if (Math.floor(animTime * 60) % 12 === 0) updateCpuMeter(animTime, false);
      rafId = requestAnimationFrame(animate);
    } else {
      updateCpuMeter(animTime, true);
      rafId = null; // Fully settled — zero background timer/RAF
    }
  }

  /* ==========================================================================
     19. EVENT WIRING
     ========================================================================== */
  function updateFooterStatus() {
    document.getElementById('footer-status').textContent =
      `DUAL-ENGINE: WSOLA RT / PV-HQ · AD2 + 4×TP LIM · ${ctx ? (ctx.sampleRate / 1000).toFixed(1) : '48.0'} kHz · ${state.bpm} BPM · ${state.slots[0].key}`;
  }

  function findHoveredMarker(clientX) {
    const slot = state.slots[state.selectedSlot];
    if (!slot || !slot.buffer || slot.slices.length < 2) return -1;
    const rect = slicerCanvas.getBoundingClientRect();
    const { viewStart, viewSpan } = getSlicerViewport(slot.buffer.length);
    const mx = clientX - rect.left;
    for (let i = 1; i < slot.slices.length; i++) {
      const px = ((slot.slices[i].start - viewStart) / viewSpan) * rect.width;
      if (Math.abs(mx - px) <= 8) return i; // Generous 16px grab zone
    }
    return -1;
  }

  // Slicer Zoom & Pan
  // Critically damped spring (response ~0.26 s) for zoom + scroll; re-targets from the live value
  const viewSpring = { active: false, target: { z: 1, s: 0 }, vz: 0, vs: 0, last: 0 };
  function springViewTo(z, sc) {
    viewSpring.target = { z, s: sc };
    // desktop keeps the instant wheel zoom; the spring is for touch (pinch) only
    if (!window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.slicerZoom = z; state.slicerScroll = sc; viewSpring.active = false;
      updateSlicerToolbar(); requestRedraw(); return;
    }
    if (viewSpring.active) return;
    viewSpring.active = true; viewSpring.vz = 0; viewSpring.vs = 0; viewSpring.last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.034, Math.max(0.001, (now - viewSpring.last) / 1000));
      viewSpring.last = now;
      const w = (2 * Math.PI) / 0.26;
      const T = viewSpring.target;
      const az = w * w * (T.z - state.slicerZoom) - 2 * w * viewSpring.vz;
      viewSpring.vz += az * dt; state.slicerZoom += viewSpring.vz * dt;
      const as = w * w * (T.s - state.slicerScroll) - 2 * w * viewSpring.vs;
      viewSpring.vs += as * dt; state.slicerScroll += viewSpring.vs * dt;
      state.slicerZoom = Math.max(1, Math.min(8, state.slicerZoom));
      state.slicerScroll = Math.max(0, Math.min(1 - 1 / state.slicerZoom, state.slicerScroll));
      updateSlicerToolbar();
      requestRedraw();
      const done = Math.abs(T.z - state.slicerZoom) < 0.002 && Math.abs(T.s - state.slicerScroll) < 0.0002 &&
                   Math.abs(viewSpring.vz) < 0.01 && Math.abs(viewSpring.vs) < 0.001;
      if (done) { state.slicerZoom = T.z; state.slicerScroll = T.s; viewSpring.active = false; updateSlicerToolbar(); requestRedraw(); return; }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  slicerCanvas.addEventListener('wheel', (e) => {
    const slot = state.slots[state.selectedSlot];
    if (!slot || !slot.buffer) return;
    e.preventDefault();
    const rect = slicerCanvas.getBoundingClientRect();
    const normX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));

    // work on the TARGET (so rapid wheel / pinch events compose), the spring chases it
    const T = viewSpring.active ? viewSpring.target : { z: state.slicerZoom, s: state.slicerScroll };
    let tz = T.z, ts = T.s;
    if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      const panDelta = ((e.deltaX || e.deltaY) / rect.width) / tz;
      ts = Math.max(0, Math.min(1 - 1 / tz, ts + panDelta));
    } else {
      const oldZoom = tz;
      const mag = Math.min(3, Math.abs(e.deltaY) / 100 || 1);
      const factor = Math.pow(1.18, mag) ** (e.deltaY < 0 ? 1 : -1);
      tz = Math.max(1.0, Math.min(8.0, oldZoom * factor));
      const anchor = ts + normX / oldZoom;
      ts = Math.max(0, Math.min(1 - 1 / tz, anchor - normX / tz));
    }
    springViewTo(tz, ts);
  }, { passive: false });

  slicerCanvas.addEventListener('mousemove', (e) => {
    const m = findHoveredMarker(e.clientX);
    slicerCanvas.style.cursor = m !== -1 ? 'col-resize' : 'crosshair';
    if (m !== state.hoveredMarker) {
      state.hoveredMarker = m;
      requestRedraw();
    }
  });
  slicerCanvas.addEventListener('mouseleave', () => {
    if (state.hoveredMarker !== -1) {
      state.hoveredMarker = -1;
      requestRedraw();
    }
  });

  // Slicer Canvas Interactions (Resize Marker, Shift+Drag Slip, Click Audition, Dbl-Click Add/Del, Tendon Drag)
  let clickAuditionTimer = null;
  slicerCanvas.addEventListener('mousedown', async (e) => {
    if (e.detail > 1) { clearTimeout(clickAuditionTimer); return; }
    const startX = e.clientX;
    if (!nodes) await initAudio();
    const slot = state.slots[state.selectedSlot];
    if (!slot.buffer || !slot.slices.length) return;
    const rect = slicerCanvas.getBoundingClientRect();
    const { viewStart, viewSpan } = getSlicerViewport(slot.buffer.length);

    const hitMarker = findHoveredMarker(startX);
    if (hitMarker !== -1 && !e.shiftKey) {
      const prevSlice = slot.slices[hitMarker - 1];
      const nextSlice = slot.slices[hitMarker];
      const minPos = prevSlice.start + 128;
      const maxPos = nextSlice.end - 128;
      const onMarkerMove = (ev) => {
        const frac = (ev.clientX - rect.left) / rect.width;
        const pos = Math.round(Math.max(minPos, Math.min(maxPos, viewStart + frac * viewSpan)));
        prevSlice.end = pos;
        nextSlice.start = pos;
        requestRedraw();
      };
      const onMarkerUp = () => {
        window.removeEventListener('mousemove', onMarkerMove);
        window.removeEventListener('mouseup', onMarkerUp);
        clearStretchCache();
        renderSequencer();
        requestRedraw();
      };
      window.addEventListener('mousemove', onMarkerMove);
      window.addEventListener('mouseup', onMarkerUp);
      return;
    }

    const frac = (startX - rect.left) / rect.width;
    const samplePos = viewStart + frac * viewSpan;
    const sliceIdx = Math.max(0, slot.slices.findIndex(s => samplePos >= s.start && samplePos <= s.end));

    // Shift + Drag: Window Slipping
    if (e.shiftKey) {
      const targetSlice = slot.slices[sliceIdx];
      const origStart = targetSlice.start, winLen = targetSlice.end - targetSlice.start, maxLen = slot.buffer.length;
      const onSlipMove = (ev) => {
        const deltaSamples = Math.round(((ev.clientX - startX) / rect.width) * viewSpan);
        const clampedStart = Math.max(0, Math.min(maxLen - winLen, origStart + deltaSamples));
        targetSlice.start = clampedStart;
        targetSlice.end = clampedStart + winLen;
        requestRedraw();
      };
      const onSlipUp = () => {
        window.removeEventListener('mousemove', onSlipMove);
        window.removeEventListener('mouseup', onSlipUp);
        clearStretchCache();
        renderSequencer();
        triggerSliceVoice(ctx, nodes, state.selectedSlot, sliceIdx, ctx.currentTime, { bus: 'DRY' });
        requestRedraw();
      };
      window.addEventListener('mousemove', onSlipMove);
      window.addEventListener('mouseup', onSlipUp);
      return;
    }

    clearTimeout(clickAuditionTimer);
    clickAuditionTimer = setTimeout(() => {
      triggerSliceVoice(ctx, nodes, state.selectedSlot, sliceIdx, ctx.currentTime, { bus: 'DRY' });
      requestRedraw();
    }, 90);
    startTendonDrag(e, state.selectedSlot, sliceIdx, SLOT_COLORS[state.selectedSlot]);
  });

  slicerCanvas.addEventListener('dblclick', (e) => {
    clearTimeout(clickAuditionTimer);
    const slot = state.slots[state.selectedSlot];
    if (!slot.buffer) return;
    const rect = slicerCanvas.getBoundingClientRect();
    const { viewStart, viewSpan } = getSlicerViewport(slot.buffer.length);
    const samplePos = Math.max(0, Math.min(slot.buffer.length - 64, Math.floor(viewStart + ((e.clientX - rect.left) / rect.width) * viewSpan)));
    const tol = viewSpan * 0.025;
    let starts = slot.slices.map(s => s.start);
    const existing = starts.findIndex((st, i) => i > 0 && Math.abs(st - samplePos) < tol);
    if (existing !== -1) starts.splice(existing, 1);
    else starts.push(samplePos);
    starts = [...new Set(starts)].sort((a, b) => a - b);
    slot.slices = starts.map((st, i) => ({ start: st, end: i + 1 < starts.length ? starts[i + 1] : slot.buffer.length }));
    clearStretchCache();
    updateSlicerToolbar();
    renderSequencer();
    requestRedraw();
  });

  // Direct Audio Drag-and-Drop to DAW + Click Export
  const exportBtn = document.getElementById('btn-export');
  exportBtn.addEventListener('click', exportPatternWav);
  exportBtn.addEventListener('dragstart', (e) => {
    if (!cachedExportWav.url) {
      toast('CLICK ⠿ WAV ONCE TO PREPARE DAW DRAG BUFFER');
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('DownloadURL', `audio/wav:${cachedExportWav.filename}:${cachedExportWav.url}`);
    e.dataTransfer.effectAllowed = 'copy';
  });

  // Top Bar & Controls
  document.getElementById('btn-play').addEventListener('click', () => { togglePlay(); requestRedraw(); });
  document.getElementById('preset-prev').addEventListener('click', () => loadPreset(state.presetIdx - 1));
  document.getElementById('preset-next').addEventListener('click', () => loadPreset(state.presetIdx + 1));
  document.getElementById('preset-wrap').addEventListener('click', () => togglePresetDrawer());
  document.getElementById('btn-close-presets').addEventListener('click', () => togglePresetDrawer(false));
  document.getElementById('btn-master-rand').addEventListener('click', randomizeAll);
  document.getElementById('btn-share').addEventListener('click', shareCurrentPreset);
  document.getElementById('btn-rand-slices').addEventListener('click', randomizeSlicesOnly);
  document.getElementById('btn-rand-pattern').addEventListener('click', randomizePatternOnly);
  document.getElementById('btn-insert-step').addEventListener('click', insertSqueezeStep);
  document.getElementById('btn-zoom-reset').addEventListener('click', () => { springViewTo(1.0, 0.0); });

  document.getElementById('btn-undo').addEventListener('click', () => {
    if (!state.undoStack.length) return;
    state.redoStack.push(snapshotSequencer());
    restoreSnapshot(state.undoStack.pop());
    updateUndoButtons();
  });
  document.getElementById('btn-redo').addEventListener('click', () => {
    if (!state.redoStack.length) return;
    state.undoStack.push(snapshotSequencer());
    restoreSnapshot(state.redoStack.pop());
    updateUndoButtons();
  });
  document.getElementById('btn-len').addEventListener('click', () => {
    if (state.lenLocked) return toast('PATTERN LENGTH LOCKED');
    pushUndo();
    state.patternLen = state.patternLen === 16 ? 8 : 16;
    state.patternIdx = 0;
    const tpls = RHYTHM_TEMPLATES[state.patternLen] || RHYTHM_TEMPLATES[16];
    state.steps = buildStepsFromTemplate(tpls[0], false);
    document.getElementById('btn-len').textContent = `${state.patternLen} STP`;
    renderPatternSelect();
    renderSequencer();
  });
  document.getElementById('sel-pattern').addEventListener('change', (e) => {
    pushUndo();
    const tpls = RHYTHM_TEMPLATES[state.patternLen] || RHYTHM_TEMPLATES[16];
    state.patternIdx = Number(e.target.value) % tpls.length;
    const tpl = tpls[state.patternIdx];
    const maxG = Math.max(...tpl.groups);
    while (state.groupMap.length <= maxG) {
      const slotIdx = Math.floor(Math.random() * 4);
      const cnt = Math.max(1, state.slots[slotIdx].slices.length);
      state.groupMap.push({ slotIdx, sliceIdx: Math.floor(Math.random() * cnt) });
    }
    state.steps = buildStepsFromTemplate(tpl, true);
    renderSequencer();
  });
  document.getElementById('btn-stretch').addEventListener('click', () => {
    const slot = state.slots[state.selectedSlot];
    slot.stretch = !slot.stretch;
    clearStretchCache();
    updateSlicerToolbar();
    toast(`SLOT ${state.selectedSlot + 1} TIME-STRETCH: ${slot.stretch ? 'ON (WSOLA/PV)' : 'OFF (REPITCH)'}`);
  });
  document.getElementById('btn-len-lock').addEventListener('click', (e) => {
    state.lenLocked = !state.lenLocked;
    e.target.textContent = state.lenLocked ? '🔒' : '🔓';
    e.target.classList.toggle('active', state.lenLocked);
  });
  document.getElementById('sel-metro').addEventListener('change', (e) => state.metro = e.target.value);
  document.getElementById('btn-clear').addEventListener('click', () => {
    pushUndo();
    state.steps.forEach(s => { if (!s.isLocked) { s.isEmpty = true; s.pitch = 0; s.reps = 1; s.rev = false; s.pan = 0; s.vol = 0.9; } });
    renderSequencer();
    toast('UNLOCKED STEPS CLEARED');
  });

  document.getElementById('bpm-box').addEventListener('mousedown', (e) => {
    const startY = e.clientY, startBpm = state.bpm;
    let undoPushed = false;
    const onMove = (ev) => {
      const nextBpm = Math.max(80, Math.min(180, Math.round(startBpm + (startY - ev.clientY) / 3)));
      if (nextBpm !== state.bpm) {
        if (!undoPushed) { pushUndo(); undoPushed = true; }
        state.bpm = nextBpm;
        document.getElementById('bpm-val').textContent = state.bpm;
        clearStretchCache();
        updateFooterStatus();
        syncFxParamsToAudio();
      }
    };
    const onUp = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  });

  window.addEventListener('mousedown', (e) => { if (e.target.closest && e.target.closest('[data-act="gate"],[data-act="fade-in"],[data-act="fade-out"],[data-act="vol"],[data-act="pitch"],.knob-wrap,#bpm-box')) document.body.classList.add('is-dragging'); });
  window.addEventListener('mouseup', () => document.body.classList.remove('is-dragging'));

  document.querySelectorAll('.section-tab').forEach(tab => {
    const txt = tab.textContent;
    tab.innerHTML = [...txt].map(c => `<span class="ch">${c}</span>`).join('');
    tab.addEventListener('click', () => {
      document.querySelectorAll('.section-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const v = tab.dataset.view;
      document.getElementById('band-slicer').style.display = (v === 'ALL' || v === 'SLICER') ? 'grid' : 'none';
      document.getElementById('band-sequencer').style.display = (v === 'ALL' || v === 'SEQUENCER') ? 'flex' : 'none';
      document.getElementById('band-dock').style.display = (v === 'ALL' || v === 'FX') ? 'grid' : 'none';
      document.getElementById('band-midi').classList.toggle('open', v === 'MIDI');
      ['band-slicer', 'band-sequencer', 'band-dock', 'band-midi'].forEach(id => {
        const el = document.getElementById(id);
        if (el.style.display !== 'none' && (id !== 'band-midi' || v === 'MIDI')) { el.classList.remove('view-in'); void el.offsetWidth; el.classList.add('view-in'); }
      });
      tick(8);
      const hd = document.getElementById('help-drawer');
      hd.classList.toggle('open', v === 'HELP');
      if (v === 'HELP') renderHelp();
      requestRedraw();
    });
  });

  document.querySelectorAll('#slicer-modes .mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.slots[state.selectedSlot].mode = btn.dataset.mode;
      computeSlices(state.selectedSlot);
      updateSlicerToolbar();
      renderSequencer();
      requestRedraw();
    });
  });
  document.getElementById('slice-param-slider').addEventListener('input', (e) => {
    state.slots[state.selectedSlot].sens = Number(e.target.value);
    computeSlices(state.selectedSlot);
    renderSequencer();
    requestRedraw();
  });

  document.getElementById('audio-file-input').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const idx = Number(e.target.dataset.slot || 0);
    e.target.value = '';
    try {
      await initAudio();
      const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
      state.slots[idx].buffer = decoded;
      state.slots[idx].revBuffer = null;
      state.slots[idx].name = file.name.toUpperCase();
      const info = analyzeAudioSample(decoded, idx);
      computeSlices(idx);
      renderSlots();
      renderSequencer();
      requestRedraw();
      toast(`SLOT ${idx + 1}: ${info.bpm} BPM (${info.bpmConf}%) · ${info.key} (${info.shift >= 0 ? '+' : ''}${info.shift}st)`);
    } catch (_) {
      toast('FAILED TO DECODE AUDIO FILE');
    }
  });

  document.getElementById('btn-rand-samples').addEventListener('click', async () => {
    await initAudio();
    const bufs = state.slots.map(s => ({ b: s.buffer, n: s.name, bpm: s.bpm, key: s.key, root: s.root, isMinor: s.isMinor, isTonal: s.isTonal, conf: s.conf }));
    for (let i = bufs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bufs[i], bufs[j]] = [bufs[j], bufs[i]];
    }
    state.slots.forEach((s, i) => {
      s.buffer = bufs[i].b; s.revBuffer = null; s.name = bufs[i].n;
      s.bpm = bufs[i].bpm; s.key = bufs[i].key; s.root = bufs[i].root; s.isMinor = bufs[i].isMinor; s.isTonal = bufs[i].isTonal; s.conf = bufs[i].conf;
      s.shift = i === 0 ? 0 : computeKeyShiftSemitones(s, state.slots[0]);
      computeSlices(i);
    });
    document.getElementById('master-key-badge').textContent = `4 SAMPLE SLOTS (${state.slots[0].key})`;
    updateFooterStatus();
    renderSlots();
    renderSequencer();
    requestRedraw();
    toast('SAMPLES SHUFFLED & KEY-MATCHED');
  });

  document.getElementById('btn-modifiers').addEventListener('click', (e) => {
    const bar = document.getElementById('modifiers-bar');
    const isCollapsed = bar.classList.toggle('collapsed');
    e.target.classList.toggle('active', !isCollapsed);
    e.target.textContent = isCollapsed ? 'MODIFIERS ▾' : 'MODIFIERS ▴';
  });
  document.querySelectorAll('#modifiers-bar .mini-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pushUndo();
      const m = btn.dataset.mod;
      state.steps.forEach(s => {
        if (s.isLocked) return;
        if (m === 'rand-gates') s.gate = 0.25 + Math.random() * 0.75;
        if (m === 'clear-gates') s.gate = 1.0;
        if (m === 'rand-fade-in') { s.fadeIn = Math.random() * 0.65; s.fadeOut = 0.05; }
        if (m === 'rand-fade-out') { s.fadeOut = Math.random() * 0.65; s.fadeIn = 0.05; }
        if (m === 'clear-fades') { s.fadeIn = 0.04; s.fadeOut = 0.06; }
        if (m === 'rand-reps') s.reps = [1, 1, 2, 4][Math.floor(Math.random() * 4)];
        if (m === 'clear-reps') s.reps = 1;
        if (m === 'rand-pitch') s.pitch = sampleScalePitch();
        if (m === 'clear-pitch') s.pitch = 0;
        if (m === 'rand-rev') s.rev = Math.random() < 0.35;
        if (m === 'clear-rev') s.rev = false;
        if (m === 'rand-pan') s.pan = [-0.75, 0, 0, 0.75][Math.floor(Math.random() * 4)];
        if (m === 'clear-pan') s.pan = 0;
      });
      renderSequencer();
    });
  });

  document.getElementById('sel-scale').addEventListener('change', (e) => state.scale = e.target.value);
  document.getElementById('btn-bipolar').addEventListener('click', (e) => {
    state.bipolarPitch = !state.bipolarPitch;
    e.target.textContent = state.bipolarPitch ? '±BI' : '+UP';
    e.target.classList.toggle('active', state.bipolarPitch);
  });

  document.querySelectorAll('#fx-bus-tabs .mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#fx-bus-tabs .mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeFxBus = btn.dataset.bus;
      renderFxRack();
      requestRedraw();
    });
  });
  document.getElementById('bus1-send').addEventListener('input', (e) => {
    state.busSend.bus1 = Number(e.target.value) / 100;
    if (nodes) nodes.bus1Send.gain.value = state.busSend.bus1;
  });
  document.getElementById('bus2-send').addEventListener('input', (e) => {
    state.busSend.bus2 = Number(e.target.value) / 100;
    if (nodes) nodes.bus2Send.gain.value = state.busSend.bus2;
  });

  document.getElementById('btn-rand-keys').addEventListener('click', () => {
    state.midiMap = state.midiMap.map(() => {
      const sl = Math.floor(Math.random() * 4);
      const cnt = Math.max(1, state.slots[sl].slices.length);
      return { slotIdx: sl, sliceIdx: Math.floor(Math.random() * cnt) };
    });
    renderMidiKeys();
  });
  // Live Performance FX Pads (1: Tape Stop, 2: 1/32 Roll, 3: Half-Speed, 4: DJ High-Pass Sweep)
  async function setPerfFx(mode) {
    if (mode > 0 && !nodes) await initAudio();
    if (state.perfActive === mode) return;
    state.perfActive = mode;
    document.querySelectorAll('.perf-pad').forEach(btn => {
      btn.classList.toggle('held', Number(btn.dataset.perf) === mode);
    });
    if (!nodes || !ctx) return;

    const now = ctx.currentTime;
    // Worklet modes 1..3
    if (nodes.masterDspNode && nodes.masterDspNode.port) {
      nodes.masterDspNode.port.postMessage({ perfMode: (mode >= 1 && mode <= 3) ? mode : 0 });
    }
    // Mode 4: Resonant DJ High-Pass Sweep
    if (mode === 4) {
      nodes.mFilt.type = 'highpass';
      nodes.mFilt.Q.setTargetAtTime(6.5, now, 0.02);
      nodes.mFilt.frequency.cancelScheduledValues(now);
      nodes.mFilt.frequency.setValueAtTime(140, now);
      nodes.mFilt.frequency.exponentialRampToValueAtTime(4200, now + 0.55);
    } else {
      syncFxParamsToAudio();
    }
    requestRedraw(mode > 0 ? 120 : 0);
  }

  document.querySelectorAll('.perf-pad').forEach(pad => {
    const mode = Number(pad.dataset.perf);
    const onDown = (e) => { e.preventDefault(); setPerfFx(mode); };
    const onUp = () => { if (state.perfActive === mode) setPerfFx(0); };
    pad.addEventListener('mousedown', onDown);
    pad.addEventListener('touchstart', (ev) => { tick(10); onDown(ev); }, { passive: false });
    pad.addEventListener('mouseup', onUp);
    pad.addEventListener('mouseleave', onUp);
    pad.addEventListener('touchend', onUp);
  });

  // Web MIDI API Hardware Input (Note-On C1–B2 + CC1 Filter / CC71 Tight / CC74 Gate)
  async function connectWebMidi() {
    const badge = document.getElementById('midi-device-badge');
    const perfBadge = document.getElementById('perf-midi-status');
    if (!navigator.requestMIDIAccess) {
      if (badge) badge.textContent = 'MIDI: UNSUPPORTED';
      if (perfBadge) perfBadge.textContent = 'WEB MIDI: NOT SUPPORTED IN THIS BROWSER';
      toast('WEB MIDI NOT SUPPORTED IN THIS BROWSER');
      return;
    }
    try {
      const midiAccess = await navigator.requestMIDIAccess();
      const bindInputs = () => {
        const names = [];
        midiAccess.inputs.forEach(input => {
          names.push(input.name || 'MIDI DEVICE');
          input.onmidimessage = (msg) => {
            const [status, d1, d2] = msg.data;
            const cmd = status & 0xF0;
            if (cmd === 0x90 && d2 > 0) {
              const idx = ((d1 - 36) % 24 + 24) % 24;
              triggerMidiKey(idx);
            } else if (cmd === 0xB0) {
              const norm = d2 / 127;
              if (d1 === 1) {
                const mFilt = state.fx.master.find(f => f.type === 'FILTER');
                if (mFilt) { mFilt.p1 = norm; syncFxParamsToAudio(); renderFxRack(); requestRedraw(); }
              } else if (d1 === 74) {
                state.macros.gate = norm; renderMacros(); renderSequencer();
              } else if (d1 === 71) {
                state.macros.tight = norm; renderMacros();
              }
            }
          };
        });
        const label = names.length ? `MIDI: ${names[0].slice(0, 18).toUpperCase()}` : 'MIDI: NO DEVICE';
        if (badge) badge.textContent = label;
        if (perfBadge) perfBadge.textContent = `WEB ${label}`;
      };
      bindInputs();
      midiAccess.onstatechange = bindInputs;
      toast('WEB MIDI CONNECTED');
    } catch (_) {
      if (badge) badge.textContent = 'MIDI: DENIED';
      toast('WEB MIDI ACCESS DENIED');
    }
  }

  document.getElementById('btn-connect-midi').addEventListener('click', connectWebMidi);
  document.getElementById('btn-save-preset').addEventListener('click', saveUserPreset);
  document.getElementById('btn-export-preset').addEventListener('click', exportCurrentPresetJson);
  document.getElementById('btn-export-bank').addEventListener('click', exportUserBankJson);
  document.getElementById('btn-import-preset').addEventListener('click', () => document.getElementById('preset-file-input').click());
  document.getElementById('preset-file-input').addEventListener('change', (e) => {
    const files = [...e.target.files];
    e.target.value = '';
    if (files.length) importPresetFiles(files);
  });
  document.getElementById('btn-norm').addEventListener('click', (e) => e.currentTarget.classList.toggle('active'));
  document.getElementById('preset-save-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); saveUserPreset(); }
  });
  document.getElementById('btn-resample').addEventListener('click', resampleToActiveSlot);
  document.getElementById('btn-bank-a').addEventListener('click', () => switchBank('A'));
  document.getElementById('btn-bank-b').addEventListener('click', () => switchBank('B'));
  document.getElementById('btn-copy-ab').addEventListener('click', copyActiveBankToOther);
  document.getElementById('btn-chain-ab').addEventListener('click', () => {
    state.chainAB = !state.chainAB;
    updateBankButtons();
    toast(state.chainAB ? '2-BAR MODE: BANK A → B CHAIN ON' : '1-BAR MODE: SINGLE BANK');
  });

  document.getElementById('swing-slider').addEventListener('input', (e) => {
    state.swing = Number(e.target.value);
    document.getElementById('swing-val').textContent = `${state.swing}%`;
  });
  document.getElementById('hum-slider').addEventListener('input', (e) => {
    state.humanize = Number(e.target.value);
    document.getElementById('hum-val').textContent = `${state.humanize}%`;
  });

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) document.getElementById('btn-redo').click();
      else document.getElementById('btn-undo').click();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Escape') { togglePresetDrawer(false); toggleHelp(false); return; }
    if (e.key === '?') { toggleHelp(); return; }
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); requestRedraw(); return; }
    const perfMatch = /^Digit([1-4])$/.exec(e.code);
    if (perfMatch && e.shiftKey) { setPerfFx(Number(perfMatch[1])); return; }
    if (e.shiftKey) return;
    const idx = KEY_BINDINGS.indexOf(e.key.toLowerCase());
    if (idx !== -1) triggerMidiKey(idx);
  });
  window.addEventListener('keyup', (e) => {
    const perfMatch = /^Digit([1-4])$/.exec(e.code);
    if (perfMatch && state.perfActive === Number(perfMatch[1])) setPerfFx(0);
    if (e.key === 'Shift' && state.perfActive) setPerfFx(0);
  });

  /* ==========================================================================
     20. INTEGRATED GUIDE
     ========================================================================== */
  const HELP_SECTIONS = [
    { id: 'start', title: 'START', html: `
      <h4>So legst du los (60 Sekunden)</h4>
      <ul>
        <li><kbd>SPACE</kbd> oder <b>▶ PLAY</b> startet den Loop. Beim ersten Start werden 4 Demo-Samples erzeugt (Bass, Piano, Perkussion, Lead).</li>
        <li><b>Eigene Audiodatei laden:</b> im Sample-Bay links auf <kbd>↑</kbd> klicken oder eine Datei auf eine Slot-Zeile ziehen. BPM und Tonart werden erkannt, alle Slots werden auf Slot 1 abgestimmt.</li>
        <li><b>Slice anhören:</b> in die Wellenform klicken.</li>
        <li><b>Slice in den Sequencer legen:</b> aus der Wellenform (oder von einer Slot-Zeile) auf einen Step ziehen und loslassen. Eine Linie folgt dem Mauszeiger.</li>
        <li><b>✦ RAND</b> würfelt Pattern, Slices, Gates und Busse neu. Gesperrte Steps (🔒) bleiben unberührt.</li>
        <li><b>↶ / ↷</b> oder <kbd>Cmd/Ctrl+Z</kbd> / <kbd>+Shift+Z</kbd> machen fast alles rückgängig (inkl. BPM, FX, Macros).</li>
        <li>Das <b>Metronom</b> ist standardmäßig aus (Dropdown METRO). Es landet nie im Export.</li>
      </ul>
      <h4>Am Handy / Tablet</h4>
      <ul>
        <li>Alles lässt sich per Finger ziehen: Gate-Balken, Fades, Volume, Pitch, Macros, BPM und Slice-Marker.</li>
        <li><b>Sequencer seitlich wischen</b> (auf freie Fläche in den Steps, nicht auf Regler), um alle 16 Steps zu sehen.</li>
        <li><b>Slicer:</b> mit zwei Fingern zoomen (Pinch) und verschieben. <b>Doppeltippen</b> = Marker setzen, Step teilen, Wert zurücksetzen.</li>
        <li><b>Step umsortieren:</b> Step-Kopf lang drücken (kurzes Vibrieren), dann auf den Ziel-Step ziehen und loslassen.</li>
        <li><b>Slice in einen Step legen:</b> Slot-Zeile antippen und auf einen Step ziehen.</li>
        <li>Bildschirm bleibt beim Abspielen an. iPhone: Ton läuft auch bei stumm geschaltetem Schalter (iOS 16.4+). Quer halten gibt mehr Platz.</li>
      </ul>
      <p class="note">Tipp: Mit den Reitern ALL / SLICER / SEQ / FX / MIDI / HELP oben wechselst du die Ansicht. Diese Anleitung ist der Reiter HELP (Taste ? oder ESC zum Zurückgehen).</p>` },

    { id: 'samples', title: 'SAMPLES & SLICER', html: `
      <h4>Slots</h4>
      <ul>
        <li>4 Slots, jeder mit eigener Farbe. Klick wählt den Slot für den Slicer. <kbd>M</kbd> = Mute.</li>
        <li>Anzeige: BPM · Tonart · Konfidenz · Transposition (st) · Anzahl Slices.</li>
        <li><b>RAND</b> mischt die Samples zwischen den Slots und stimmt sie neu auf Slot 1 ab.</li>
        <li><b>⟳ RESAMPLE</b> rendert den aktuellen Loop inkl. aller FX als nahtlosen Loop in den gewählten Slot. Danach kannst du ihn neu zerschneiden.</li>
      </ul>
      <h4>Slice-Modi</h4>
      <ul>
        <li><b>TRANSIENT:</b> schneidet an Anschlägen (Regler SENS = Empfindlichkeit).</li>
        <li><b>RMS:</b> schneidet, wenn die Lautstärke eine Schwelle überschreitet.</li>
        <li><b>FIXED:</b> gleich lange Stücke (Regler STEPS).</li>
        <li><b>GRID:</b> 4 / 8 / 12 / 16 / 24 / 32 Teilungen (Regler DIV).</li>
        <li><b>STRETCH</b> an = Slices werden pitch-neutral ans Projekt-BPM angepasst; aus = reines Re-Pitchen.</li>
      </ul>
      <h4>Von Hand editieren</h4>
      <ul>
        <li><kbd>Mausrad</kbd> zoomt, <kbd>Shift+Rad</kbd> verschiebt, Klick auf <b>1.0×</b> setzt zurück.</li>
        <li>Marker ziehen = Slice-Grenze verschieben. <kbd>Shift+Ziehen</kbd> = Slice-Fenster verschieben (Slip).</li>
        <li><kbd>Doppelklick</kbd> auf die Wellenform = Marker setzen; Doppelklick auf einen Marker = löschen.</li>
      </ul>` },

    { id: 'seq', title: 'SEQUENCER', html: `
      <h4>Pattern</h4>
      <ul>
        <li><b>16 STP / 8 STP</b> wechselt die Länge, 🔓/🔒 sperrt sie. Das Dropdown wählt einen Rhythmus: <b>SLICE</b> = wiederkehrende Slice-Gruppen (z. B. A-B-A-C), <b>RHYTHM</b> = nur das Raster (Dembow, Clave, UK Garage, Footwork, Amen, Drill, Machine Gun …). Über 60 Vorlagen.</li>
        <li><b>SLICES</b> würfelt nur die Slice-Zuordnung, <b>PATTERN</b> nur den Rhythmus. <b>+ STEP</b> quetscht einen neuen Step hinein.</li>
        <li>Step-Kopf ziehen = Reihenfolge ändern. <kbd>Doppelklick</kbd> auf einen Step = in zwei Hälften teilen. 🔓 = Step sperren.</li>
      </ul>
      <h4>Pro Step</h4>
      <ul>
        <li><b>Gate-Griff</b> (schwarzer Balken): Länge des Steps. <b>◢ ◣</b> = Fade-In / Fade-Out.</li>
        <li><b>↻</b> neuer zufälliger Slice, <b>×</b> Pause, <b>1× / 2× / 4×</b> Wiederholungen (Ratchets), <b>±st</b> Tonhöhe (vertikal ziehen, Doppelklick = 0), <b>REV</b> rückwärts, <b>L/C/R</b> Pan.</li>
        <li>Unten links: Bus <b>DRY / B1 / B2</b> (anklicken zum Wechseln). Unten rechts: Lautstärke <b>V</b> (vertikal ziehen, Doppelklick = 90).</li>
        <li>Halte beim Ziehen <kbd>Cmd/Ctrl</kbd> = wirkt auf <b>alle</b> ungesperrten Steps.</li>
      </ul>
      <h4>Groove & Varianten</h4>
      <ul>
        <li><b>SWING</b> 50–72 % (MPC-Stil), <b>HUM</b> = zufällige Mikro-Timing- und Lautstärkeschwankung.</li>
        <li><b>MODIFIERS ▴</b>: Zufall/Löschen für Gates, Fades, Reps, Pitch, Rev und Pan über alle ungesperrten Steps.</li>
        <li><b>Bank A / B:</b> zwei Pattern zum Vergleichen. <b>CPY</b> kopiert die aktive Bank in die andere, <b>A→B</b> spielt A und B abwechselnd (2 Takte). Bank B startet als Variation von A mit Fill am Ende.</li>
      </ul>` },

    { id: 'fx', title: 'MACROS & FX', html: `
      <h4>6 Macros (vertikal ziehen, <kbd>Shift</kbd> = fein, Doppelklick = Reset)</h4>
      <table>
        <tr><td>GATE</td><td>kürzt/verlängert alle Gates gleichzeitig.</td></tr>
        <tr><td>NUDGE</td><td>Wahrscheinlichkeit, dass ein Step zufällig einen anderen Slice des Slots nimmt.</td></tr>
        <tr><td>CHANCE</td><td>Wahrscheinlichkeit, dass ein Step überhaupt spielt.</td></tr>
        <tr><td>TIGHT</td><td>wie stark das Ende jedes Slices ausgeblendet wird (knackiger = höher).</td></tr>
        <tr><td>RAND PITCH</td><td>Wahrscheinlichkeit für zufällige Transposition aus der gewählten Skala (SCALE: 30 Skalen von Dur/Moll, Modes und Pentatonik über Exoten wie Hirajoshi bis zu Akkord-Arpeggios; ±BI = auch abwärts).</td></tr>
        <tr><td>GLOBAL ST</td><td>transponiert alles von −12 bis +12 Halbtöne.</td></tr>
      </table>
      <h4>FX-Racks</h4>
      <ul>
        <li><b>BUS 1</b> (B1): Delay + Glitch · <b>BUS 2</b> (B2): Reverb, OTT, Shaper, Filter · <b>MASTER</b>: gilt für alles. <b>B1 SEND / B2 SEND</b> regeln, wie viel in die Busse geht.</li>
        <li>Jede Karte: Typ (DELAY, REVERB, DISTORTION, OTT, FILTER, GLITCH, GRAINS, SHAPER), Modus, zwei Regler, <b>ON/OFF</b>. Reihenfolge per <b>◀ ▶</b> oder Karte ziehen.</li>
        <li><b>GLITCH:</b> PROB = Wahrscheinlichkeit pro 16tel. <b>OTT:</b> 3-Band-Multiband-Kompressor. <b>SHAPER:</b> Pump-Effekt im Takt. <b>FILTER (Master):</b> kurze Öffnungs-Sweeps pro Step.</li>
        <li>Unten rechts im Footer: Pegelanzeigen für DRY, BUS 1, BUS 2 und OUT. Der Master hat einen Limiter bei −0,3 dBTP.</li>
      </ul>` },

    { id: 'perform', title: 'PERFORM & MIDI', html: `
      <h4>Perf-FX (halten)</h4>
      <ul>
        <li><kbd>Shift+1</kbd> Tape Stop · <kbd>Shift+2</kbd> 1/32-Roll · <kbd>Shift+3</kbd> Half-Speed · <kbd>Shift+4</kbd> DJ-Highpass-Sweep. Alternativ die Pads mit der Maus gedrückt halten. Loslassen beendet den Effekt.</li>
      </ul>
      <h4>Slices spielen</h4>
      <ul>
        <li>Tastatur: <kbd>Z S X D C V G B H N J M</kbd> (untere Oktave) und <kbd>Q 2 W 3 E R 5 T 6 Y 7 U</kbd> (obere Oktave) triggern 24 Tasten, Anzeige im Tab <b>MIDI</b>.</li>
        <li><b>RAND KEYS</b> belegt die Tasten neu. <b>⚡ CONNECT MIDI</b> verbindet ein MIDI-Gerät (Chrome/Edge).</li>
        <li>Hardware: Noten C1–B2 spielen die Tasten. <b>CC1</b> = Master-Filter, <b>CC74</b> = Gate, <b>CC71</b> = Tight.</li>
      </ul>
      <h4>Metronom</h4>
      <ul><li>Dropdown <b>METRO</b>: Aus (Standard), 4/4 Kick, Dubstep, DnB, Rhythm. Nur zum Mithören, nie im Export und nicht Teil eines Presets.</li></ul>
      <h4>BPM</h4>
      <ul><li>Auf die BPM-Anzeige klicken und <b>vertikal ziehen</b> (80–180). Die Slices werden pitch-neutral nachgestretcht.</li></ul>` },

    { id: 'presets', title: 'PRESETS', html: `
      <h4>Laden & speichern</h4>
      <ul>
        <li><b>&lt; &gt;</b> blättern durch die Presets, ein Klick auf den Namen öffnet die Liste (10 Factory-Grooves + deine eigenen).</li>
        <li>Namen eintippen und <b>+ SAVE</b> speichert deinen aktuellen Groove im Browser (localStorage). <b>×</b> löscht ihn wieder.</li>
        <li>Ein Preset enthält: Pattern A + B (inkl. A→B), alle Step-Einstellungen, FX-Racks, Macros, Bus-Sends, BPM, Swing, Humanize, Skala sowie Slice-Modus, Empfindlichkeit, Stretch, Mute und Slice-Marker der Slots.</li>
        <li>Nicht enthalten: Audiodateien (zu groß) und das Metronom. Auf einem Rechner mit anderen Samples werden die Slice-Marker neu berechnet.</li>
      </ul>
      <h4>Teilen & sichern</h4>
      <ul>
        <li><b>⤓ EXPORT</b> lädt das aktuelle Preset als <i>.slice01.json</i> herunter. <b>⤓ ALL USER</b> packt alle eigenen Presets in eine Bank-Datei.</li>
        <li><b>⤒ IMPORT</b> lädt eine oder mehrere solcher Dateien (einzeln oder Bank) und legt sie als User-Presets an. Fremde Dateien werden vor dem Laden geprüft und bereinigt.</li>
        <li><b>⤴ SHARE</b> kopiert einen komprimierten Link (<i>#p=…</i>) mit dem ganzen Preset. Wer ihn öffnet, bekommt den Groove als „SHARED PRESET“. Der Link funktioniert auf der Seite, auf der du ihn erzeugt hast.</li>
      </ul>` },

    { id: 'export', title: 'EXPORT', html: `
      <h4>⠿ WAV — bounce mit voller FX-Kette</h4>
      <ul>
        <li>Der Export nutzt dieselbe Signalkette wie das Live-Hören (Delay, Glitch, Reverb, OTT, Shaper, Master-Filter, Sättigung, Limiter) plus den hochwertigen Phase-Vocoder fürs Time-Stretching.</li>
        <li><b>WAV: LOOP</b> — nahtloser Loop. Ein Vorlauf-Durchgang wird mitgerendert und verworfen, dadurch laufen Reverb- und Delay-Fahnen am Loop-Punkt sauber in den Anfang hinein.</li>
        <li><b>LOOP ×2 / ×4</b> — mehrere Durchgänge hintereinander (Zufallsanteile wie CHANCE/NUDGE variieren dabei).</li>
        <li><b>ONE-SHOT + TAIL</b> — ein Durchgang mit vollständigem FX-Ausklang (ca. 3 s) und kurzem Fade am Ende.</li>
        <li>Ist <b>A→B</b> aktiv, werden beide Bänke nacheinander exportiert.</li>
        <li><b>24 BIT</b> (Standard) oder <b>16 BIT</b> (mit Dither). <b>NORM</b> hebt leise Exporte auf −1 dBFS an (nie leiser).</li>
        <li>Die Datei trägt Tempo und Taktzahl im Header (ACID-Tag), damit Programme, die das lesen, den Loop passend einordnen können. Der Dateiname enthält Preset, BPM und Länge.</li>
      </ul>
      <h4>In die DAW ziehen</h4>
      <ul><li>Nach dem ersten Klick auf <b>⠿ WAV</b> kannst du den Button direkt in deine DAW oder auf den Desktop ziehen (nur Chrome/Edge). Er enthält immer den zuletzt gerenderten Export.</li></ul>
      <p class="note">Der Export rechnet je nach Pattern einige Sekunden. Der Button ist währenddessen gesperrt.</p>` },

    { id: 'keys', title: 'TASTEN', html: `
      <h4>Tastenkürzel</h4>
      <table>
        <tr><td>SPACE</td><td>Play / Stop</td></tr>
        <tr><td>?</td><td>Reiter HELP öffnen / zurück zum Player</td></tr>
        <tr><td>ESC</td><td>Preset-Liste und Anleitung schließen</td></tr>
        <tr><td>Cmd/Ctrl+Z</td><td>Undo (mit Shift: Redo)</td></tr>
        <tr><td>Shift+1…4</td><td>Perf-FX halten (Tape Stop, 1/32-Roll, Half-Speed, DJ-Sweep)</td></tr>
        <tr><td>Z S X D C V G B H N J M</td><td>Slice-Tasten, untere Oktave</td></tr>
        <tr><td>Q 2 W 3 E R 5 T 6 Y 7 U</td><td>Slice-Tasten, obere Oktave</td></tr>
        <tr><td>Mausrad (Slicer)</td><td>Zoom · mit Shift: verschieben</td></tr>
        <tr><td>Cmd/Ctrl beim Ziehen</td><td>Gate, Fade, Pitch oder Volume für alle ungesperrten Steps</td></tr>
        <tr><td>Doppelklick / Doppeltippen</td><td>Step teilen · Marker setzen/löschen · Wert zurücksetzen (Macro, Pitch, Volume)</td></tr>
      </table>
      <h4>Häufige Fragen</h4>
      <ul>
        <li><b>Es ist nichts zu hören?</b> Erst <b>PLAY</b> drücken (Browser starten Audio erst nach einer Aktion) und prüfen, ob der Slot gemutet ist.</li>
        <li><b>Klingt der Export anders als live?</b> Zufallsanteile (CHANCE, NUDGE, GLITCH, RAND PITCH) würfeln bei jedem Durchgang neu. Setze sie für einen reproduzierbaren Export auf 100 % / 0 %.</li>
        <li><b>Wo ist mein Preset?</b> Eigene Presets liegen im Browser dieses Rechners. Für Backup oder Umzug nutze <b>⤓ ALL USER</b>.</li>
      </ul>` }
  ];

  let helpActive = 'start';
  function renderHelp() {
    const tabs = document.getElementById('help-tabs');
    const content = document.getElementById('help-content');
    tabs.innerHTML = HELP_SECTIONS.map(sec =>
      `<button type="button" class="help-tab ${sec.id === helpActive ? 'active' : ''}" data-help="${sec.id}">${sec.title}</button>`).join('');
    const cur = HELP_SECTIONS.find(sec => sec.id === helpActive) || HELP_SECTIONS[0];
    content.innerHTML = cur.html;
    content.scrollTop = 0;
  }

  function toggleHelp(forceOpen) {
    const isOpen = document.getElementById('help-drawer').classList.contains('open');
    const want = forceOpen !== undefined ? forceOpen : !isOpen;
    if (want === isOpen) return;
    const tab = document.querySelector(`.section-tab[data-view="${want ? 'HELP' : 'ALL'}"]`);
    if (tab) tab.click();
  }

  document.getElementById('btn-close-help').addEventListener('click', () => toggleHelp(false));
  document.getElementById('help-tabs').addEventListener('click', (e) => {
    const id = e.target.dataset && e.target.dataset.help;
    if (!id) return;
    helpActive = id;
    renderHelp();
  });

  /* ==========================================================================
     21. TOUCH BRIDGE — turns finger drags into the mouse drags the UI is built on
     ========================================================================== */
  (() => {
    const IMMEDIATE = '[data-act="vol"], [data-act="pitch"], .knob-wrap, #bpm-box';
    const HORIZONTAL = '[data-act="gate"], [data-act="fade-in"], [data-act="fade-out"], #slicer-canvas';
    const LONGPRESS = '.slot-row';
    const DRAG_SEL = `${IMMEDIATE}, ${HORIZONTAL}, ${LONGPRESS}`;
    // synthetic mouse events go to the original target while it is attached, otherwise to window
    // (controls that re-render mid-drag would otherwise lose every following event)
    const mouse = (type, t, el, extra = {}) => {
      const target = el && el.isConnected ? el : window;
      target.dispatchEvent(new MouseEvent(type, {
        bubbles: true, cancelable: true, view: window, clientX: t.clientX, clientY: t.clientY,
        screenX: t.screenX, screenY: t.screenY, button: 0, buttons: type === 'mouseup' ? 0 : 1, detail: 1, ...extra
      }));
    };

    let drag = null;       // active bridged drag {mode, started, ...}
    let lastTap = null;
    let reorder = null;
    let pinch = null;

    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const stepCellAt = (x, y) => { const el = document.elementFromPoint(x, y); return el ? el.closest('.step-cell') : null; };
    const clearReorderMarks = () => document.querySelectorAll('.step-dragging-touch, .step-drag-over-touch').forEach(c => c.classList.remove('step-dragging-touch', 'step-drag-over-touch'));

    function beginDrag(d, t) {
      d.started = true;
      document.body.classList.add('is-dragging');
      mouse('mousedown', { clientX: d.x, clientY: d.y, screenX: t.screenX, screenY: t.screenY }, d.target);
    }

    document.addEventListener('touchstart', (e) => {
      initAudioOnGesture();
      const slicerHit = e.target.closest && e.target.closest('#slicer-canvas');
      if (slicerHit && e.touches.length === 2) {
        if (drag) { if (drag.started) mouse('mouseup', drag.last, drag.target); clearTimeout(drag.timer); drag = null; }
        pinch = { d: dist(e.touches[0], e.touches[1]), mx: (e.touches[0].clientX + e.touches[1].clientX) / 2 };
        e.preventDefault();
        return;
      }
      if (e.touches.length !== 1) return;
      const t = e.touches[0];

      const head = e.target.closest && e.target.closest('.step-head');
      if (head && !(e.target.dataset && e.target.dataset.act === 'lock')) {
        const cell = head.closest('.step-cell');
        reorder = { cell, idx: cell ? Number(cell.dataset.step) : -1, active: false, x: t.clientX, y: t.clientY, timer: null };
        bindTarget(e.target);
        reorder.timer = setTimeout(() => {
          if (!reorder) return;
          reorder.active = true;
          cell.classList.add('step-dragging-touch');
          tick(15);
        }, 280);
        return;
      }

      const el = e.target.closest && e.target.closest(DRAG_SEL);
      if (!el || e.target.closest('button, select, input, a')) return;
      const mode = el.matches(IMMEDIATE) ? 'immediate' : (el.matches(LONGPRESS) ? 'longpress' : 'horizontal');
      bindTarget(e.target);
      drag = { el, target: e.target, mode, x: t.clientX, y: t.clientY, t0: performance.now(), moved: false, last: t, started: false, timer: null, abandoned: false };
      if (mode === 'immediate') {
        e.preventDefault();               // small control: own the gesture right away
        beginDrag(drag, t);
      } else if (mode === 'longpress') {
        drag.timer = setTimeout(() => { if (drag && !drag.started && !drag.abandoned) { beginDrag(drag, drag.last); tick(12); } }, 260);
      }
      // 'horizontal': decide on first movement (vertical = scroll the page, horizontal = control)
    }, { passive: false });

    // Touch events stay bound to the ORIGINAL touch target for the whole gesture. If a control re-renders
    // (target detached) they no longer bubble to document, so we also listen on the target itself.
    const guard = (fn) => (e) => { if (e.__sliceDone) return; e.__sliceDone = true; fn(e); };
    const moveH = guard((e) => {
      if (pinch && e.touches.length === 2) {
        e.preventDefault();
        const d = dist(e.touches[0], e.touches[1]);
        const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const cv = document.getElementById('slicer-canvas');
        const r = cv.getBoundingClientRect();
        const base = { bubbles: true, cancelable: true, clientX: mx, clientY: r.top + r.height / 2 };
        if (Math.abs(d - pinch.d) > 1) {
          cv.dispatchEvent(new WheelEvent('wheel', { ...base, deltaY: -(d - pinch.d) * 2.2 }));
          pinch.d = d;
        }
        if (Math.abs(mx - pinch.mx) > 1) {
          cv.dispatchEvent(new WheelEvent('wheel', { ...base, shiftKey: true, deltaY: -(mx - pinch.mx) }));
          pinch.mx = mx;
        }
        return;
      }
      if (reorder) {
        const t = e.touches[0];
        if (!reorder.active) {
          if (Math.hypot(t.clientX - reorder.x, t.clientY - reorder.y) > 10) { clearTimeout(reorder.timer); reorder = null; }
          return;
        }
        if (e.cancelable) e.preventDefault();
        document.querySelectorAll('.step-drag-over-touch').forEach(c => c.classList.remove('step-drag-over-touch'));
        const over = stepCellAt(t.clientX, t.clientY);
        if (over && over !== reorder.cell) over.classList.add('step-drag-over-touch');
        const grid = document.getElementById('seq-grid');
        const gr = grid.getBoundingClientRect();
        if (t.clientX > gr.right - 40) grid.scrollLeft += 14;
        else if (t.clientX < gr.left + 40) grid.scrollLeft -= 14;
        return;
      }
      if (!drag) return;
      const t = e.touches[0];
      drag.last = t;
      const dx = t.clientX - drag.x, dy = t.clientY - drag.y;
      if (Math.hypot(dx, dy) > 6) drag.moved = true;

      if (!drag.started) {
        if (drag.mode === 'immediate') return;
        if (!drag.moved) return;
        if (drag.mode === 'longpress') {          // moved before the long-press fired = the user is scrolling
          clearTimeout(drag.timer); drag.abandoned = true; return;
        }
        // horizontal mode: a mostly vertical first move = page scroll, leave it to the browser
        if (Math.abs(dy) > Math.abs(dx) * 1.2) { drag.abandoned = true; return; }
        if (!e.cancelable) { drag.abandoned = true; return; }
        beginDrag(drag, t);
      }
      if (drag.abandoned) return;
      if (e.cancelable) e.preventDefault();
      mouse('mousemove', t, drag.target);
    });
    document.addEventListener('touchmove', moveH, { passive: false });

    const finish = (e, cancelled) => {
      if (pinch) { if (e.touches.length < 2) pinch = null; return; }
      if (reorder) {
        clearTimeout(reorder.timer);
        const r = reorder; reorder = null;
        if (r.active) {
          const t = e.changedTouches[0];
          const over = stepCellAt(t.clientX, t.clientY);
          clearReorderMarks();
          if (!cancelled && over && over !== r.cell) {
            const to = Number(over.dataset.step);
            if (Number.isInteger(to) && r.idx >= 0 && to !== r.idx) {
              pushUndo();
              const [moved] = state.steps.splice(r.idx, 1);
              state.steps.splice(to, 0, moved);
              recalcStepTicks();
              renderSequencer();
              tick(12);
              toast('STEPS REORDERED');
            }
          }
        }
        return;
      }
      if (!drag) return;
      const d = drag; drag = null;
      clearTimeout(d.timer);
      document.body.classList.remove('is-dragging');
      const t = e.changedTouches[0];
      if (d.started) {
        mouse('mouseup', t, d.target);
        if (e.cancelable) e.preventDefault();    // no duplicate compat mouse events
        const quick = performance.now() - d.t0 < 320;
        if (!cancelled && !d.moved && quick && d.mode === 'immediate') {
          mouse('click', t, d.target);
          const now = performance.now();
          if (lastTap && now - lastTap.t < 340 && lastTap.el === d.el && Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) < 30) {
            mouse('dblclick', t, d.target, { detail: 2 });
            lastTap = null;
          } else lastTap = { t: now, el: d.el, x: t.clientX, y: t.clientY };
        }
        return;
      }
      // not started = plain tap on a horizontal/longpress control: the browser's own compat mouse events
      // handle the click; we only add double-tap -> dblclick
      if (!cancelled && !d.moved && performance.now() - d.t0 < 320) {
        const now = performance.now();
        if (lastTap && now - lastTap.t < 340 && lastTap.el === d.el && Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) < 30) {
          mouse('dblclick', t, d.target, { detail: 2 });
          lastTap = null;
        } else lastTap = { t: now, el: d.el, x: t.clientX, y: t.clientY };
      }
    };
    const endH = guard((e) => { finish(e, false); unbindTarget(); });
    const cancelH = guard((e) => { finish(e, true); unbindTarget(); });
    document.addEventListener('touchend', endH, { passive: false });
    document.addEventListener('touchcancel', cancelH, { passive: false });
    let boundEl = null;
    function bindTarget(el) {
      unbindTarget();
      boundEl = el;
      el.addEventListener('touchmove', moveH, { passive: false });
      el.addEventListener('touchend', endH, { passive: false });
      el.addEventListener('touchcancel', cancelH, { passive: false });
    }
    function unbindTarget() {
      if (!boundEl) return;
      boundEl.removeEventListener('touchmove', moveH);
      boundEl.removeEventListener('touchend', endH);
      boundEl.removeEventListener('touchcancel', cancelH);
      boundEl = null;
    }

    // double-tap on a step body = split (those cells are not in DRAG_SEL, so detect separately)
    document.addEventListener('touchend', (e) => {
      if (drag || reorder) return;
      const body = e.target.closest && e.target.closest('.step-body');
      if (!body || e.target.closest('button, [data-act]')) return;
      const t = e.changedTouches[0];
      const now = performance.now();
      if (lastTap && now - lastTap.t < 340 && lastTap.el === body && Math.hypot(t.clientX - lastTap.x, t.clientY - lastTap.y) < 30) {
        mouse('dblclick', t, body, { detail: 2 });
        lastTap = null;
      } else {
        lastTap = { t: now, el: body, x: t.clientX, y: t.clientY };
      }
    }, { passive: true });

    // iOS: play through the media channel (ignores the silent switch) + unlock audio on first touch
    let unlocked = false;
    function initAudioOnGesture() {
      if (unlocked) return;
      unlocked = true;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}
      try {
        const a = document.createElement('audio');
        a.setAttribute('playsinline', '');
        a.loop = true;
        a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQAAAAA=';
        a.play().catch(() => {});
      } catch (_) {}
    }

    // keep the screen awake while playing (Android/iOS 16.4+)
    let wakeLock = null;
    async function syncWakeLock() {
      try {
        if (state.playing && navigator.wakeLock && !wakeLock) {
          wakeLock = await navigator.wakeLock.request('screen');
          wakeLock.addEventListener('release', () => { wakeLock = null; });
        } else if (!state.playing && wakeLock) {
          await wakeLock.release(); wakeLock = null;
        }
      } catch (_) {}
    }
    window.addEventListener('slice:playback-change', syncWakeLock);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncWakeLock(); });

    // sharper canvases after rotation / resize
    window.addEventListener('orientationchange', () => setTimeout(() => { requestRedraw(); renderSequencer(); }, 250));
  })();

  // Boot
  document.querySelectorAll('button').forEach(button => {
    button.type = 'button';
    if (!button.hasAttribute('aria-label')) {
      const label = button.getAttribute('title') || button.textContent.trim();
      if (label) button.setAttribute('aria-label', label);
    }
  });
  document.querySelectorAll('canvas').forEach(canvas => {
    if (!canvas.hasAttribute('aria-label')) {
      canvas.setAttribute('aria-label', canvas.id || 'Audio visualization');
      canvas.setAttribute('role', 'img');
    }
  });
  loadUserPresetsFromStorage();
  loadPreset(0, false);
  readPresetFromHash().then(shared => {
    if (shared) { loadPreset(0, false, shared); toast('SHARED PRESET LOADED'); }
  });
  renderSlots();
  renderFxRack();
  initMidiMap();
  updateUndoButtons();
  requestRedraw();
})();
