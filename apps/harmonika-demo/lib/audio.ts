import { midiToFreq } from "./accordion";

export type VoiceKind = "treble" | "bass" | "chord";

interface Voice {
  oscillators: OscillatorNode[];
  gain: GainNode;
}

/**
 * Tiny reed-like synth built on the Web Audio API. Treble notes use two slightly
 * detuned sawtooth "reeds" (the musette tremolo typical of a frajtonarica).
 */
export class AccordionSynth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private filters = new Map<VoiceKind, BiquadFilterNode>();
  private held = new Map<string, Voice>();
  private scheduledBuses = new Map<VoiceKind, GainNode>();

  /**
   * Must be called from a user gesture (iOS/Safari audio unlock). Synchronous on
   * purpose: resume() may stay pending in some browsers, and the UI must not wait.
   */
  ensure(): AudioContext {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      const compressor = this.ctx.createDynamicsCompressor();
      this.master.connect(compressor).connect(this.ctx.destination);
      const cutoff: Record<VoiceKind, number> = { treble: 3200, bass: 700, chord: 1600 };
      (Object.keys(cutoff) as VoiceKind[]).forEach((kind) => {
        const filter = this.ctx!.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = cutoff[kind];
        filter.Q.value = 0.7;
        filter.connect(this.master!);
        this.filters.set(kind, filter);
      });
    }
    if (this.ctx.state === "suspended") void this.ctx.resume().catch(() => undefined);
    return this.ctx;
  }

  get now(): number {
    return this.ctx?.currentTime ?? 0;
  }

  private createVoice(kind: VoiceKind, midis: number[], start: number, output?: AudioNode): Voice {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    const level = kind === "treble" ? 0.16 : kind === "bass" ? 0.32 : 0.07;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + 0.025);
    gain.connect(output ?? this.filters.get(kind)!);

    const detunes = kind === "treble" ? [-7, 7] : [0];
    const oscillators: OscillatorNode[] = [];
    midis.forEach((midi) => {
      detunes.forEach((detune) => {
        const osc = ctx.createOscillator();
        osc.type = kind === "bass" ? "triangle" : "sawtooth";
        osc.frequency.value = midiToFreq(midi);
        osc.detune.value = detune;
        osc.connect(gain);
        osc.start(start);
        oscillators.push(osc);
      });
    });
    return { oscillators, gain };
  }

  private releaseVoice(voice: Voice, at: number) {
    voice.gain.gain.cancelScheduledValues(at);
    voice.gain.gain.setValueAtTime(voice.gain.gain.value, at);
    voice.gain.gain.linearRampToValueAtTime(0, at + 0.08);
    voice.oscillators.forEach((osc) => osc.stop(at + 0.1));
  }

  /** Start a held note (live playing). */
  noteOn(id: string, kind: VoiceKind, midis: number[]) {
    if (!this.ctx) return;
    this.noteOff(id);
    this.held.set(id, this.createVoice(kind, midis, this.ctx.currentTime));
  }

  noteOff(id: string) {
    const voice = this.held.get(id);
    if (!voice || !this.ctx) return;
    this.releaseVoice(voice, this.ctx.currentTime);
    this.held.delete(id);
  }

  allOff() {
    [...this.held.keys()].forEach((id) => this.noteOff(id));
  }

  /** Schedule a note at an exact audio-clock time (auto-play). */
  schedule(kind: VoiceKind, midis: number[], start: number, duration: number) {
    if (!this.ctx) return;
    let bus = this.scheduledBuses.get(kind);
    if (!bus) {
      bus = this.ctx.createGain();
      bus.connect(this.filters.get(kind)!);
      this.scheduledBuses.set(kind, bus);
    }
    const voice = this.createVoice(kind, midis, start, bus);
    const end = start + Math.max(duration - 0.04, 0.05);
    voice.gain.gain.setValueAtTime(voice.gain.gain.value, end);
    voice.gain.gain.linearRampToValueAtTime(0, end + 0.06);
    voice.oscillators.forEach((osc) => osc.stop(end + 0.08));
  }

  /** Silence everything that was scheduled with `schedule`. */
  cancelScheduled() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.scheduledBuses.forEach((bus) => {
      bus.gain.setValueAtTime(bus.gain.value, t);
      bus.gain.linearRampToValueAtTime(0, t + 0.05);
      setTimeout(() => bus.disconnect(), 120);
    });
    this.scheduledBuses.clear();
  }
}
