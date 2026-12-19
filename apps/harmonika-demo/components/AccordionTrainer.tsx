"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BASS_BUTTONS,
  DIRECTION_LABEL,
  TREBLE_BUTTONS,
  bassMidis,
  findBass,
  findTreble,
  noteName,
  pcName,
  type Direction,
} from "@/lib/accordion";
import { AccordionSynth, type VoiceKind } from "@/lib/audio";
import { DEMO_SONG, arrange, type Arrangement } from "@/lib/song";
import { SongPicker } from "./SongPicker";
import { Instrument, ROW_COLORS, type LabelMode } from "./Instrument";
import { Tablature } from "./Tablature";

type Mode = "free" | "listen" | "practice";

const MODES: { id: Mode; label: string; short: string }[] = [
  { id: "free", label: "Prosto igranje", short: "Prosto" },
  { id: "listen", label: "Poslušaj skladbo", short: "Poslušaj" },
  { id: "practice", label: "Vadi korak za korakom", short: "Vadi" },
];

const EMPTY: ReadonlySet<string> = new Set();

/** Bass on beat 1 (and on beat 3 in 4/4 time), chords on the other beats. */
function isBassBeat(beatInBar: number, beatsPerBar: number) {
  return beatInBar === 0 || (beatsPerBar === 4 && beatInBar === 2);
}

type Feedback = { tone: "ok" | "warn" | "info"; text: string } | null;

export function AccordionTrainer() {
  const builtIn = useMemo(() => arrange(DEMO_SONG), []);
  const [arrangement, setArrangement] = useState<Arrangement>(builtIn);

  const synthRef = useRef<AccordionSynth | null>(null);
  const getSynth = () => (synthRef.current ??= new AccordionSynth());

  const [mode, setMode] = useState<Mode>("practice");
  const [direction, setDirection] = useState<Direction>("push");
  const [pressed, setPressed] = useState<ReadonlySet<string>>(EMPTY);
  const [labelMode, setLabelMode] = useState<LabelMode>("notes");
  const [bpm, setBpm] = useState(builtIn.bpm);
  const [playing, setPlaying] = useState(false);
  const [listenStep, setListenStep] = useState(-1);
  const [active, setActive] = useState<ReadonlySet<string>>(EMPTY);
  const [practiceStep, setPracticeStep] = useState(0);
  const [autoBass, setAutoBass] = useState(true);
  const [feedback, setFeedback] = useState<Feedback>(null);

  // Mirror state into refs for keyboard/pointer handlers.
  const state = useRef({ mode, direction, practiceStep, autoBass, playing });
  state.current = { mode, direction, practiceStep, autoBass, playing };

  // ---- Live sound: keep held buttons in sync with the bellows direction ----
  const sounding = useRef(new Map<string, string>());
  useEffect(() => {
    const synth = synthRef.current;
    if (!synth) return;
    const wanted = new Map<string, { kind: VoiceKind; midis: number[]; sig: string }>();
    pressed.forEach((id) => {
      const t = findTreble(id);
      if (t) {
        const midi = t[direction];
        wanted.set(id, { kind: "treble", midis: [midi], sig: String(midi) });
        return;
      }
      const b = findBass(id);
      if (b) {
        const pc = b[direction];
        wanted.set(id, { kind: b.kind, midis: bassMidis(b.kind, pc), sig: `${b.kind}${pc}` });
      }
    });
    sounding.current.forEach((sig, id) => {
      if (wanted.get(id)?.sig !== sig) {
        synth.noteOff(id);
        sounding.current.delete(id);
      }
    });
    wanted.forEach((v, id) => {
      if (!sounding.current.has(id)) {
        synth.noteOn(id, v.kind, v.midis);
        sounding.current.set(id, v.sig);
      }
    });
  }, [pressed, direction]);

  // ---- Practice: check a press against the expected step ----
  const playBarAccompaniment = useCallback(
    (bar: number) => {
      const synth = getSynth();
      const plan = arrangement.bars[bar];
      const bass = findBass(plan.bassId)!;
      const chord = findBass(plan.chordId)!;
      const spb = 60 / bpm;
      const t = synth.now + 0.02;
      synth.schedule("bass", bassMidis("bass", bass[plan.direction]), t, spb * 0.9);
      synth.schedule("chord", bassMidis("chord", chord[plan.direction]), t + spb, spb * 0.7);
      if (arrangement.beatsPerBar >= 3) {
        synth.schedule("chord", bassMidis("chord", chord[plan.direction]), t + spb * 2, spb * 0.7);
      }
    },
    [arrangement, bpm],
  );

  const checkPractice = useCallback(
    (id: string) => {
      const { practiceStep: stepIndex, direction: dir, autoBass: withBass } = state.current;
      const step = arrangement.steps[stepIndex];
      if (!step) return;
      if (!findTreble(id)) return; // basses are free to play along
      if (id === step.buttonId && dir === step.direction) {
        const isFirstOfBar = stepIndex === 0 || arrangement.steps[stepIndex - 1].bar !== step.bar;
        if (withBass && isFirstOfBar) playBarAccompaniment(step.bar);
        const next = stepIndex + 1;
        setPracticeStep(next);
        if (next >= arrangement.steps.length) {
          setFeedback({ tone: "ok", text: "Bravo! Skladbo si odigral do konca. 🎉" });
        } else {
          setFeedback({ tone: "ok", text: "Pravilno!" });
        }
      } else if (id === step.buttonId) {
        setFeedback({
          tone: "warn",
          text: `Pravi gumb, a napačna smer meha. Potrebuješ ${DIRECTION_LABEL[step.direction].toLowerCase()}.`,
        });
      } else {
        const t = findTreble(id)!;
        setFeedback({
          tone: "warn",
          text: `To je bil ${noteName(t[dir])}. Iščemo ${noteName(step.midi)}.`,
        });
      }
    },
    [arrangement, playBarAccompaniment],
  );

  // ---- Press / release ----
  const press = useCallback(
    (id: string) => {
      getSynth().ensure();
      setPressed((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        return next;
      });
      if (state.current.mode === "practice") checkPractice(id);
    },
    [checkPractice],
  );

  const release = useCallback((id: string) => {
    setPressed((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const toggleDirection = useCallback(() => {
    if (state.current.playing) return;
    setDirection((d) => (d === "push" ? "pull" : "push"));
  }, []);

  // ---- Computer keyboard ----
  useEffect(() => {
    const byCode = new Map<string, string>();
    TREBLE_BUTTONS.forEach((b) => byCode.set(b.code, b.id));
    BASS_BUTTONS.forEach((b) => byCode.set(b.code, b.id));

    const isTyping = (e: KeyboardEvent) =>
      e.target instanceof HTMLElement && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName) &&
      (e.target as HTMLInputElement).type !== "range";

    const down = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) toggleDirection();
        return;
      }
      const id = byCode.get(e.code);
      if (!id) return;
      e.preventDefault();
      if (!e.repeat) press(id);
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === "Space" && !isTyping(e)) e.preventDefault();
      const id = byCode.get(e.code);
      if (id) release(id);
    };
    const blur = () => setPressed(EMPTY);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, [press, release, toggleDirection]);

  // ---- Listen mode: schedule the whole song on the audio clock ----
  const playback = useRef<{ start: number; spb: number; raf: number } | null>(null);

  const stopPlayback = useCallback(() => {
    if (playback.current) cancelAnimationFrame(playback.current.raf);
    playback.current = null;
    synthRef.current?.cancelScheduled();
    setPlaying(false);
    setActive(EMPTY);
    setListenStep(-1);
  }, []);

  const startPlayback = useCallback(() => {
    const synth = getSynth();
    synth.ensure();
    synth.allOff();
    setPressed(EMPTY);
    const spb = 60 / bpm;
    const start = synth.now + 0.3;

    arrangement.steps.forEach((s) => {
      synth.schedule("treble", [s.midi], start + s.beat * spb, s.beats * spb);
    });
    arrangement.bars.forEach((plan) => {
      const bpb = arrangement.beatsPerBar;
      const barStart = start + plan.bar * bpb * spb;
      const bass = findBass(plan.bassId)!;
      const chord = findBass(plan.chordId)!;
      for (let b = 0; b < Math.floor(bpb); b++) {
        const isBass = isBassBeat(b, bpb);
        synth.schedule(
          isBass ? "bass" : "chord",
          bassMidis(isBass ? "bass" : "chord", (isBass ? bass : chord)[plan.direction]),
          barStart + b * spb,
          spb * (isBass ? 0.9 : 0.75),
        );
      }
    });

    setPlaying(true);
    let lastKey = "";
    const tick = () => {
      const elapsedBeats = (synth.now - start) / spb;
      if (elapsedBeats >= arrangement.totalBeats + 0.5) {
        stopPlayback();
        return;
      }
      if (elapsedBeats >= 0) {
        let stepIndex = 0;
        for (let i = 0; i < arrangement.steps.length; i++) {
          if (arrangement.steps[i].beat <= elapsedBeats) stepIndex = i;
        }
        const step = arrangement.steps[stepIndex];
        const plan = arrangement.bars[step.bar];
        const beatInBar = Math.floor(elapsedBeats) - plan.bar * arrangement.beatsPerBar;
        const ids = new Set<string>();
        if (elapsedBeats < step.beat + step.beats - 0.08) ids.add(step.buttonId);
        if (elapsedBeats - Math.floor(elapsedBeats) < 0.8 && elapsedBeats < arrangement.totalBeats) {
          ids.add(isBassBeat(beatInBar, arrangement.beatsPerBar) ? plan.bassId : plan.chordId);
        }
        const key = `${stepIndex}|${[...ids].join(",")}|${step.direction}`;
        if (key !== lastKey) {
          lastKey = key;
          setListenStep(stepIndex);
          setActive(ids);
          setDirection(step.direction);
        }
      }
      if (playback.current) playback.current.raf = requestAnimationFrame(tick);
    };
    playback.current = { start, spb, raf: requestAnimationFrame(tick) };
  }, [arrangement, bpm, stopPlayback]);

  useEffect(() => () => stopPlayback(), [stopPlayback]);

  const loadArrangement = (next: Arrangement) => {
    stopPlayback();
    setArrangement(next);
    setBpm(next.bpm);
    setPracticeStep(0);
    setFeedback(null);
    setDirection(next.steps[0]?.direction ?? "push");
  };

  const changeMode = (next: Mode) => {
    stopPlayback();
    setMode(next);
    setFeedback(null);
    if (next === "practice") setPracticeStep(0);
  };

  const resetPractice = () => {
    setPracticeStep(0);
    setFeedback(null);
    setDirection("push");
  };

  // ---- Highlights ----
  const practiceTarget = mode === "practice" ? arrangement.steps[practiceStep] : undefined;
  const targets = useMemo<ReadonlySet<string>>(
    () => (practiceTarget ? new Set([practiceTarget.buttonId]) : EMPTY),
    [practiceTarget],
  );
  const hints = useMemo<ReadonlySet<string>>(() => {
    if (!practiceTarget) return EMPTY;
    const plan = arrangement.bars[practiceTarget.bar];
    return new Set([plan.bassId, plan.chordId]);
  }, [practiceTarget, arrangement]);

  const currentStep = mode === "listen" ? listenStep : mode === "practice" ? practiceStep : -1;
  const done = mode === "practice" && practiceStep >= arrangement.steps.length;

  return (
    <div className="flex flex-col gap-4">
      <SongPicker builtIn={builtIn} current={arrangement} onLoad={loadArrangement} />

      {/* Mode switch */}
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-stone-200/70 p-1 text-sm font-semibold">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => changeMode(m.id)}
            className={`rounded-xl px-2 py-2.5 transition ${
              mode === m.id ? "bg-white text-red-800 shadow" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            <span className="sm:hidden">{m.short}</span>
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        ))}
      </div>

      {/* Mode panel */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        {mode === "free" && (
          <p className="text-sm text-stone-600">
            Pritiskaj gumbe in menjaj smer meha s klikom na meh ali s preslednico. Vsak gumb na desni ima{" "}
            <b>dva tona</b>: zgornji zveni ob stisku, spodnji ob potegu. Na računalniku igraš tudi s tipkovnico
            (vrstice Q, A in Y za melodijo, številke 1 do 8 za base).
          </p>
        )}

        {mode === "listen" && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-semibold">{arrangement.title}</div>
              <div className="text-sm text-stone-500">{arrangement.subtitle}</div>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-stone-600">
                Tempo
                <input
                  type="range"
                  min={60}
                  max={160}
                  step={2}
                  value={bpm}
                  disabled={playing}
                  onChange={(e) => setBpm(Number(e.target.value))}
                  className="w-24 accent-red-700 sm:w-32"
                />
                <span className="w-8 tabular-nums">{bpm}</span>
              </label>
              <button
                type="button"
                onClick={() => (playing ? stopPlayback() : startPlayback())}
                className={`min-w-24 rounded-xl px-4 py-2.5 font-semibold text-white shadow ${
                  playing ? "bg-stone-700 hover:bg-stone-800" : "bg-red-700 hover:bg-red-800"
                }`}
              >
                {playing ? "■ Ustavi" : "▶ Predvajaj"}
              </button>
            </div>
          </div>
        )}

        {mode === "practice" && (
          <div className="flex flex-col gap-3">
            {done ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-lg font-bold text-emerald-700">Bravo! Odigral si celoten valček. 🎉</div>
                <button
                  type="button"
                  onClick={resetPractice}
                  className="rounded-xl bg-red-700 px-4 py-2.5 font-semibold text-white shadow hover:bg-red-800"
                >
                  Še enkrat
                </button>
              </div>
            ) : practiceTarget ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <div className="text-sm text-stone-500">
                  Korak {practiceStep + 1} / {arrangement.steps.length}
                </div>
                <div className="flex items-center gap-2 text-lg font-bold">
                  <span className={`size-3 rounded-full ${ROW_COLORS[findTreble(practiceTarget.buttonId)!.row]}`} />
                  {findTreble(practiceTarget.buttonId)!.row + 1}. vrsta, gumb{" "}
                  {findTreble(practiceTarget.buttonId)!.index + 1}
                  <span className="text-stone-400">·</span>
                  <span>{noteName(practiceTarget.midi)}</span>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide ${
                    direction === practiceTarget.direction
                      ? "bg-emerald-100 text-emerald-800"
                      : "animate-pulse bg-amber-100 text-amber-800"
                  }`}
                >
                  {practiceTarget.direction === "push" ? "→ Stisk ←" : "← Poteg →"}
                  {direction !== practiceTarget.direction && " · zamenjaj meh!"}
                </span>
              </div>
            ) : null}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p
                aria-live="polite"
                className={`min-h-5 text-sm ${
                  feedback?.tone === "ok"
                    ? "text-emerald-700"
                    : feedback?.tone === "warn"
                      ? "text-amber-700"
                      : "text-stone-500"
                }`}
              >
                {feedback?.text ??
                  "Pritisni utripajoči gumb v pravi smeri meha. Basi (zeleno) zaigrajo samodejno."}
              </p>
              <div className="flex items-center gap-3 text-sm">
                <label className="flex items-center gap-1.5 text-stone-600">
                  <input
                    type="checkbox"
                    checked={autoBass}
                    onChange={(e) => setAutoBass(e.target.checked)}
                    className="accent-red-700"
                  />
                  Samodejni basi
                </label>
                {!done && practiceStep > 0 && (
                  <button type="button" onClick={resetPractice} className="font-semibold text-red-700 hover:underline">
                    Od začetka
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bellows control + labels */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={toggleDirection}
          disabled={playing}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 font-bold text-white shadow transition disabled:opacity-60 ${
            direction === "push" ? "bg-red-800" : "bg-stone-800"
          }`}
        >
          Meh: {direction === "push" ? "→ STISK ←" : "← POTEG →"}
          <span className="hidden text-xs font-normal opacity-70 sm:inline">(preslednica)</span>
        </button>
        <div className="flex rounded-xl bg-stone-200/70 p-1 text-xs font-semibold">
          {(["notes", "keys"] as LabelMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setLabelMode(m)}
              className={`rounded-lg px-3 py-1.5 ${labelMode === m ? "bg-white shadow" : "text-stone-600"}`}
            >
              {m === "notes" ? "Toni" : "Tipkovnica"}
            </button>
          ))}
        </div>
      </div>

      <Instrument
        direction={direction}
        pressed={pressed}
        targets={targets}
        hints={hints}
        active={active}
        labelMode={labelMode}
        onPress={press}
        onRelease={release}
        onToggleDirection={toggleDirection}
      />

      {mode !== "free" && (
        <Tablature
          arrangement={arrangement}
          currentStep={currentStep}
          onSelectStep={
            mode === "practice"
              ? (i) => {
                  setPracticeStep(i);
                  setFeedback(null);
                }
              : undefined
          }
        />
      )}

      <p className="text-center text-xs text-stone-500">
        Basi: {BASS_BUTTONS.filter((b) => b.kind === "bass").map((b) => `${pcName(b.push)}/${pcName(b.pull)}`).join(" · ")}{" "}
        (stisk/poteg)
      </p>
    </div>
  );
}
