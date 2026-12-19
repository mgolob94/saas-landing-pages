import { BASS_BUTTONS, TREBLE_BUTTONS, type Direction } from "./accordion";
import type { MidiNote, ParsedMidi } from "./midi";
import { findTrebleButton, type Arrangement, type BarPlan, type MelodyStep } from "./song";

const GRID = 0.5; // quantize to eighth notes
const MAX_NOTES = 600;
const DIRECTIONS: Direction[] = ["push", "pull"];

interface RawNote {
  midi: number;
  beat: number;
  beats: number;
}

const playable: Record<Direction, Set<number>> = {
  push: new Set(TREBLE_BUTTONS.map((b) => b.push)),
  pull: new Set(TREBLE_BUTTONS.map((b) => b.pull)),
};
const anyPlayable = new Set([...playable.push, ...playable.pull]);
const MIN_PLAYABLE = Math.min(...anyPlayable);
const MAX_PLAYABLE = Math.max(...anyPlayable);

/** Highest-voice ("skyline") melody, quantized to eighth notes. */
export function extractMelody(notes: MidiNote[], track: number | "all"): RawNote[] {
  const source = notes.filter((n) => n.channel !== 9 && n.duration >= 0.15 && (track === "all" || n.track === track));
  const byOnset = new Map<number, MidiNote>();
  for (const n of source) {
    const onset = Math.round(n.start / GRID) * GRID;
    const current = byOnset.get(onset);
    if (!current || n.midi > current.midi) byOnset.set(onset, n);
  }
  const onsets = [...byOnset.keys()].sort((a, b) => a - b);
  const melody: RawNote[] = [];
  onsets.forEach((onset, i) => {
    const n = byOnset.get(onset)!;
    const next = onsets[i + 1] ?? Infinity;
    const length = Math.max(GRID, Math.round(n.duration / GRID) * GRID);
    melody.push({ midi: n.midi, beat: onset, beats: Math.min(length, next - onset) });
  });
  return melody.slice(0, MAX_NOTES);
}

function nearestPlayable(midi: number, preferred: Direction): number {
  for (let d = 0; d <= 12; d++) {
    for (const candidate of [midi + d, midi - d]) {
      if (playable[preferred].has(candidate)) return candidate;
    }
  }
  return midi;
}

/** Pick the transposition that makes the most notes and whole bars playable. */
function bestTransposition(melody: RawNote[], beatsPerBar: number): number {
  let best = { t: 0, score: -Infinity };
  for (let t = -24; t <= 24; t++) {
    const shifted = melody.map((n) => n.midi + t);
    if (Math.min(...shifted) < MIN_PLAYABLE - 2 || Math.max(...shifted) > MAX_PLAYABLE + 2) continue;
    let score = 0;
    const bars = new Map<number, number[]>();
    shifted.forEach((m, i) => {
      if (anyPlayable.has(m)) score += 2;
      const bar = Math.floor(melody[i].beat / beatsPerBar);
      bars.set(bar, [...(bars.get(bar) ?? []), m]);
    });
    bars.forEach((ms) => {
      if (DIRECTIONS.some((d) => ms.every((m) => playable[d].has(m)))) score += 3;
    });
    score -= Math.abs(t) * 0.05 + (t % 12 === 0 ? 0 : 0.5);
    if (score > best.score) best = { t, score };
  }
  return best.t;
}

function triadContains(root: number, pc: number) {
  const rel = (pc - root + 12) % 12;
  return rel === 0 || rel === 4 || rel === 7;
}

export interface ImportResult {
  arrangement: Arrangement;
  transposition: number;
  adjustedNotes: number;
}

export function arrangeImported(
  parsed: ParsedMidi,
  track: number | "all",
  title: string,
): ImportResult {
  const beatsPerBar = parsed.beatsPerBar;
  const raw = extractMelody(parsed.notes, track);
  if (!raw.length) throw new Error("V izbrani sledi ni melodije.");

  // Start at the first bar that has notes.
  const offset = Math.floor(raw[0].beat / beatsPerBar) * beatsPerBar;
  const melody = raw.map((n) => ({ ...n, beat: n.beat - offset }));

  const transposition = bestTransposition(melody, beatsPerBar);
  const lastBar = Math.floor(melody[melody.length - 1].beat / beatsPerBar);

  const steps: MelodyStep[] = [];
  const bars: BarPlan[] = [];
  let adjustedNotes = 0;
  let previous: BarPlan | null = null;

  for (let bar = 0; bar <= lastBar; bar++) {
    const inBar = melody
      .filter((n) => Math.floor(n.beat / beatsPerBar) === bar)
      .map((n) => ({ ...n, midi: n.midi + transposition }));

    if (!inBar.length) {
      const carry: BarPlan = previous
        ? { ...previous, bar }
        : { bar, chord: 10, direction: "push", bassId: "b0", chordId: "c0" };
      bars.push(carry);
      previous = carry;
      continue;
    }

    // Bellows direction for the bar: the one that covers most of the notes.
    const coverage = (d: Direction) => inBar.filter((n) => playable[d].has(n.midi)).length;
    const direction: Direction = coverage("pull") > coverage("push") ? "pull" : "push";

    // Bass: the pair (in this direction) whose major triad fits the melody best.
    let bestPair = 0;
    let bestScore = -1;
    BASS_BUTTONS.filter((b) => b.kind === "bass").forEach((b) => {
      const root = b[direction];
      const score = inBar.reduce((sum, n) => sum + (triadContains(root, n.midi % 12) ? n.beats : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        bestPair = b.index;
      }
    });
    const chord = BASS_BUTTONS.find((b) => b.id === `b${bestPair}`)![direction];
    const plan: BarPlan = { bar, chord, direction, bassId: `b${bestPair}`, chordId: `c${bestPair}` };
    bars.push(plan);
    previous = plan;

    inBar.forEach((n) => {
      let midi = n.midi;
      let dir: Direction = direction;
      let buttonId = findTrebleButton(midi, dir);
      if (!buttonId) {
        const other: Direction = dir === "push" ? "pull" : "push";
        buttonId = findTrebleButton(midi, other);
        if (buttonId) dir = other;
      }
      if (!buttonId) {
        midi = nearestPlayable(midi, dir);
        buttonId = findTrebleButton(midi, dir);
        adjustedNotes++;
      }
      if (!buttonId) return;
      steps.push({ step: steps.length, bar, beat: n.beat, beats: n.beats, midi, buttonId, direction: dir });
    });
  }

  const last = steps[steps.length - 1];
  return {
    transposition,
    adjustedNotes,
    arrangement: {
      title,
      subtitle: `Uvoženo iz MIDI · ${beatsPerBar}/4${transposition ? ` · transponirano za ${transposition > 0 ? "+" : ""}${transposition} pol tona` : ""}`,
      beatsPerBar,
      bpm: Math.min(200, Math.max(50, parsed.bpm)),
      steps,
      bars,
      totalBeats: Math.ceil((last.beat + last.beats) / beatsPerBar) * beatsPerBar,
    },
  };
}
