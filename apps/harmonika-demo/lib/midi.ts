/** Minimal Standard MIDI File reader (format 0 and 1). Runs fully in the browser. */

export interface MidiNote {
  track: number;
  channel: number;
  midi: number;
  /** Start and duration in quarter-note beats. */
  start: number;
  duration: number;
  velocity: number;
}

export interface MidiTrackInfo {
  index: number;
  name: string;
  noteCount: number;
  isDrums: boolean;
}

export interface ParsedMidi {
  notes: MidiNote[];
  tracks: MidiTrackInfo[];
  bpm: number;
  beatsPerBar: number;
}

class Reader {
  pos = 0;
  constructor(private view: DataView) {}
  get length() {
    return this.view.byteLength;
  }
  u8() {
    return this.view.getUint8(this.pos++);
  }
  u16() {
    const v = this.view.getUint16(this.pos);
    this.pos += 2;
    return v;
  }
  u32() {
    const v = this.view.getUint32(this.pos);
    this.pos += 4;
    return v;
  }
  str(n: number) {
    let s = "";
    for (let i = 0; i < n; i++) s += String.fromCharCode(this.u8());
    return s;
  }
  varLen() {
    let value = 0;
    for (let i = 0; i < 4; i++) {
      const b = this.u8();
      value = (value << 7) | (b & 0x7f);
      if (!(b & 0x80)) break;
    }
    return value;
  }
}

export function parseMidi(buffer: ArrayBuffer): ParsedMidi {
  const r = new Reader(new DataView(buffer));
  if (r.str(4) !== "MThd") throw new Error("To ni MIDI datoteka.");
  const headerLength = r.u32();
  r.u16(); // format
  const trackCount = r.u16();
  const division = r.u16();
  r.pos = 8 + headerLength;
  if (division & 0x8000) throw new Error("SMPTE časovni zapis ni podprt.");
  const ticksPerBeat = division;

  const notes: MidiNote[] = [];
  const tracks: MidiTrackInfo[] = [];
  let tempo = 500000; // µs per quarter
  let tempoFound = false;
  let beatsPerBar = 0;

  for (let t = 0; t < trackCount && r.pos < r.length; t++) {
    const id = r.str(4);
    const length = r.u32();
    const end = r.pos + length;
    if (id !== "MTrk") {
      r.pos = end;
      continue;
    }
    let tick = 0;
    let status = 0;
    let name = "";
    let count = 0;
    let drums = false;
    const open = new Map<string, { tick: number; velocity: number }>();

    while (r.pos < end) {
      tick += r.varLen();
      let byte = r.u8();
      if (byte < 0x80) {
        // running status
        r.pos--;
        byte = status;
      } else if (byte < 0xf0) {
        status = byte;
      }

      if (byte === 0xff) {
        const type = r.u8();
        const len = r.varLen();
        const dataStart = r.pos;
        if (type === 0x03 && !name) name = r.str(len);
        else if (type === 0x51 && len === 3) {
          const v = (r.u8() << 16) | (r.u8() << 8) | r.u8();
          if (!tempoFound) {
            tempo = v;
            tempoFound = true;
          }
        } else if (type === 0x58 && len >= 2 && !beatsPerBar) {
          const numerator = r.u8();
          const denominator = 2 ** r.u8();
          beatsPerBar = (numerator * 4) / denominator;
        }
        r.pos = dataStart + len;
        continue;
      }
      if (byte === 0xf0 || byte === 0xf7) {
        r.pos += r.varLen();
        continue;
      }

      const type = byte & 0xf0;
      const channel = byte & 0x0f;
      if (type === 0x80 || type === 0x90) {
        const midi = r.u8();
        const velocity = r.u8();
        const key = `${channel}:${midi}`;
        if (type === 0x90 && velocity > 0) {
          if (!open.has(key)) open.set(key, { tick, velocity });
        } else {
          const started = open.get(key);
          if (started) {
            open.delete(key);
            if (tick > started.tick) {
              notes.push({
                track: t,
                channel,
                midi,
                start: started.tick / ticksPerBeat,
                duration: (tick - started.tick) / ticksPerBeat,
                velocity: started.velocity,
              });
              count++;
              if (channel === 9) drums = true;
            }
          }
        }
      } else if (type === 0xc0 || type === 0xd0) {
        r.pos += 1;
      } else {
        r.pos += 2; // 0xA0, 0xB0, 0xE0
      }
    }
    r.pos = end;
    tracks.push({ index: t, name: name.trim() || `Sled ${t + 1}`, noteCount: count, isDrums: drums });
  }

  if (!notes.length) throw new Error("V datoteki ni not.");
  notes.sort((a, b) => a.start - b.start || b.midi - a.midi);
  return {
    notes,
    tracks: tracks.filter((tr) => tr.noteCount > 0),
    bpm: Math.round(60_000_000 / tempo),
    beatsPerBar: beatsPerBar > 0 && beatsPerBar <= 8 ? beatsPerBar : 4,
  };
}
