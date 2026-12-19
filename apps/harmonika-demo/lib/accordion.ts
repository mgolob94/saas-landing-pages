/**
 * Simplified model of a 3-row diatonic button accordion ("frajtonarica")
 * tuned B–Es–As, the most common tuning in Slovenia.
 *
 * Every treble button gives a different note on push (stisk) and pull (poteg).
 * Each row follows the classic diatonic pattern:
 *   push: 5-1-3-5-1-3…  (notes of the tonic chord)
 *   pull: 7-2-4-6-7-2…  (the remaining scale notes)
 * Real instruments differ by maker; this layout is meant for learning the logic.
 */

export type Direction = "push" | "pull";

export const DIRECTION_LABEL: Record<Direction, string> = {
  push: "Stisk",
  pull: "Poteg",
};

/** Slovenian/German note names (B = Bb, H = B natural). */
const PITCH_NAMES = ["C", "Des", "D", "Es", "E", "F", "Fis", "G", "As", "A", "B", "H"];

export function noteName(midi: number, withOctave = false): string {
  const name = PITCH_NAMES[((midi % 12) + 12) % 12];
  if (!withOctave) return name;
  return `${name}${Math.floor(midi / 12) - 1}`;
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export interface TrebleButton {
  id: string;
  row: number; // 0-based
  index: number; // 0-based, low to high
  push: number; // midi
  pull: number; // midi
  key: string; // label printed on a Slovenian (QWERTZ) keyboard
  code: string; // KeyboardEvent.code, layout independent
}

export interface TrebleRow {
  name: string;
  tonic: string;
  buttons: TrebleButton[];
}

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const BUTTONS_PER_ROW = 10;

/** Push degrees cycle 5,1,3 and pull degrees cycle 7,2,4,6 (1-based scale degrees). */
function buildRow(row: number, tonicMidi: number, firstPushMidi: number): TrebleButton[] {
  const scale = (degree: number) => MAJOR[(degree - 1) % 7];
  const pushDegrees = [5, 1, 3];
  const pullDegrees = [7, 2, 4, 6];

  const pushNotes: number[] = [];
  let current = firstPushMidi;
  for (let i = 0; i < BUTTONS_PER_ROW; i++) {
    const pc = (tonicMidi + scale(pushDegrees[i % 3])) % 12;
    while (current % 12 !== pc) current++;
    pushNotes.push(current);
    current++;
  }

  const pullNotes: number[] = [];
  current = firstPushMidi + 1;
  for (let i = 0; i < BUTTONS_PER_ROW; i++) {
    const pc = (tonicMidi + scale(pullDegrees[i % 4])) % 12;
    while (current % 12 !== pc) current++;
    pullNotes.push(current);
    current++;
  }

  return pushNotes.map((push, index) => ({
    id: `t${row}-${index}`,
    row,
    index,
    push,
    pull: pullNotes[index],
    key: "",
    code: "",
  }));
}

const KEY_LABELS = ["QWERTZUIOP", "ASDFGHJKLČ", "YXCVBNM,.-"];
const KEY_CODES = [
  ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP"],
  ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon"],
  ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash"],
];

// MIDI: Bb = 58 (B3), Eb = 63 (Es4), Ab = 56 (As3)
export const TREBLE_ROWS: TrebleRow[] = [
  { name: "1. vrsta", tonic: "B", buttons: buildRow(0, 58, 53) }, // starts F3
  { name: "2. vrsta", tonic: "Es", buttons: buildRow(1, 63, 58) }, // starts B3
  { name: "3. vrsta", tonic: "As", buttons: buildRow(2, 56, 63) }, // starts Es4
].map((row, r) => ({
  ...row,
  buttons: row.buttons.map((b) => ({ ...b, key: KEY_LABELS[r][b.index], code: KEY_CODES[r][b.index] })),
}));

export const TREBLE_BUTTONS: TrebleButton[] = TREBLE_ROWS.flatMap((r) => r.buttons);

export type BassKind = "bass" | "chord";

export interface BassButton {
  id: string;
  kind: BassKind;
  index: number;
  push: number; // root pitch class
  pull: number;
  key: string;
  code: string;
}

/** 8 basses: 4 bass notes + 4 chords, each changing with the bellows. */
const BASS_PAIRS: { push: number; pull: number }[] = [
  { push: 10, pull: 5 }, // B / F
  { push: 3, pull: 10 }, // Es / B
  { push: 8, pull: 3 }, // As / Es
  { push: 5, pull: 0 }, // F / C
];

export const BASS_BUTTONS: BassButton[] = [
  ...BASS_PAIRS.map((p, index) => ({ id: `b${index}`, kind: "bass" as const, index, ...p, key: String(index + 1), code: `Digit${index + 1}` })),
  ...BASS_PAIRS.map((p, index) => ({ id: `c${index}`, kind: "chord" as const, index, ...p, key: String(index + 5), code: `Digit${index + 5}` })),
];

/** Bass note in octave 2, chord as a major triad around octave 3/4. */
export function bassMidis(kind: BassKind, rootPc: number): number[] {
  if (kind === "bass") return [36 + rootPc];
  const root = 48 + rootPc;
  return [root, root + 4, root + 7].map((m) => (m > 62 ? m - 12 : m));
}

export function pcName(pc: number): string {
  return PITCH_NAMES[((pc % 12) + 12) % 12];
}

export function findTreble(id: string): TrebleButton | undefined {
  return TREBLE_BUTTONS.find((b) => b.id === id);
}

export function findBass(id: string): BassButton | undefined {
  return BASS_BUTTONS.find((b) => b.id === id);
}
