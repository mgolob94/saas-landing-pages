import { BASS_BUTTONS, TREBLE_ROWS, type Direction } from "./accordion";

export interface SongBar {
  /** Chord root as a pitch class (B = 10, Es = 3, F = 5). */
  chord: number;
  /** Melody notes as [midi, beats]. Beats per bar always add up to 3 (waltz). */
  notes: [number, number][];
}

export interface Song {
  title: string;
  subtitle: string;
  key: string;
  defaultBpm: number;
  bars: SongBar[];
}

// Pitch classes
const B = 10;
const ES = 3;
const F = 5;

// MIDI numbers
const A4 = 69;
const B4 = 70;
const C5 = 72;
const D5 = 74;
const ES5 = 75;
const F5 = 77;
const G5 = 79;

/** A simple waltz in B major (Bb), written in the style of Slovenian folk waltzes. */
export const DEMO_SONG: Song = {
  title: "Valček na vasi",
  subtitle: "Valček v ljudskem slogu, priredba za začetnike",
  key: "B-dur",
  defaultBpm: 116,
  bars: [
    { chord: B, notes: [[D5, 2], [C5, 1]] },
    { chord: B, notes: [[B4, 2], [D5, 1]] },
    { chord: F, notes: [[C5, 2], [ES5, 1]] },
    { chord: F, notes: [[C5, 3]] },
    { chord: F, notes: [[C5, 2], [B4, 1]] },
    { chord: F, notes: [[A4, 2], [C5, 1]] },
    { chord: B, notes: [[B4, 2], [D5, 1]] },
    { chord: B, notes: [[B4, 3]] },
    { chord: B, notes: [[F5, 2], [D5, 1]] },
    { chord: ES, notes: [[ES5, 2], [G5, 1]] },
    { chord: B, notes: [[F5, 2], [D5, 1]] },
    { chord: F, notes: [[C5, 3]] },
    { chord: F, notes: [[ES5, 2], [C5, 1]] },
    { chord: F, notes: [[A4, 2], [C5, 1]] },
    { chord: B, notes: [[D5, 2], [C5, 1]] },
    { chord: B, notes: [[B4, 3]] },
  ],
};

export interface MelodyStep {
  /** Index of the step within the whole song. */
  step: number;
  bar: number;
  beat: number; // beat position from the start of the song
  beats: number;
  midi: number;
  buttonId: string;
  direction: Direction;
}

export interface BarPlan {
  bar: number;
  /** Chord root pitch class used for the bass accompaniment. */
  chord: number;
  direction: Direction;
  bassId: string;
  chordId: string;
}

export interface Arrangement {
  title: string;
  subtitle: string;
  beatsPerBar: number;
  bpm: number;
  steps: MelodyStep[];
  bars: BarPlan[];
  totalBeats: number;
}

export function findTrebleButton(midi: number, direction: Direction): string | undefined {
  for (const row of TREBLE_ROWS) {
    const hit = row.buttons.find((b) => b[direction] === midi);
    if (hit) return hit.id;
  }
  return undefined;
}

export function findBassPair(rootPc: number, direction: Direction): number | undefined {
  const hit = BASS_BUTTONS.find((b) => b.kind === "bass" && b[direction] === rootPc);
  return hit?.index;
}

/**
 * Works out the fingering: for every bar, pick the bellows direction in which the
 * bass, the chord and all melody notes are available (push preferred), then the
 * lowest row that has each melody note in that direction.
 */
export function arrange(song: Song): Arrangement {
  const steps: MelodyStep[] = [];
  const bars: BarPlan[] = [];
  let beat = 0;

  song.bars.forEach((bar, barIndex) => {
    const direction = (["push", "pull"] as Direction[]).find(
      (dir) => findBassPair(bar.chord, dir) !== undefined && bar.notes.every(([midi]) => findTrebleButton(midi, dir)),
    );
    if (!direction) {
      throw new Error(`Bar ${barIndex + 1} cannot be played in one bellows direction`);
    }
    const pair = findBassPair(bar.chord, direction)!;
    bars.push({ bar: barIndex, chord: bar.chord, direction, bassId: `b${pair}`, chordId: `c${pair}` });

    bar.notes.forEach(([midi, beats]) => {
      steps.push({
        step: steps.length,
        bar: barIndex,
        beat,
        beats,
        midi,
        buttonId: findTrebleButton(midi, direction)!,
        direction,
      });
      beat += beats;
    });
  });

  return {
    title: song.title,
    subtitle: `${song.subtitle} · ${song.key} · 3/4`,
    beatsPerBar: 3,
    bpm: song.defaultBpm,
    steps,
    bars,
    totalBeats: beat,
  };
}
