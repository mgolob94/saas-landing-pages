"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { arrangeImported } from "@/lib/importMelody";
import { parseMidi, type ParsedMidi } from "@/lib/midi";
import type { Arrangement } from "@/lib/song";

interface SongPickerProps {
  builtIn: Arrangement;
  current: Arrangement;
  onLoad: (arrangement: Arrangement) => void;
}

const MAX_FILE_BYTES = 2 * 1024 * 1024;

export function SongPicker({ builtIn, current, onLoad }: SongPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [parsed, setParsed] = useState<{ midi: ParsedMidi; title: string } | null>(null);
  const [track, setTrack] = useState<number | "all">("all");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const build = (midi: ParsedMidi, title: string, selected: number | "all") => {
    try {
      const result = arrangeImported(midi, selected, title);
      onLoad(result.arrangement);
      setError(null);
      setInfo(
        `${result.arrangement.steps.length} not v ${result.arrangement.bars.length} taktih` +
          (result.adjustedNotes ? ` · ${result.adjustedNotes} not prilagojenih na najbližji ton harmonike` : ""),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Uvoz ni uspel.");
    }
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setError("Datoteka je prevelika (največ 2 MB).");
      return;
    }
    setBusy(true);
    try {
      const midi = parseMidi(await file.arrayBuffer());
      const title = file.name.replace(/\.(mid|midi)$/i, "").replace(/[_-]+/g, " ").trim() || "Uvožena skladba";
      setParsed({ midi, title });
      setTrack("all");
      build(midi, title, "all");
    } catch (err) {
      setParsed(null);
      setError(err instanceof Error ? err.message : "Datoteke ni bilo mogoče prebrati.");
    } finally {
      setBusy(false);
    }
  };

  const isBuiltIn = current === builtIn;
  const melodicTracks = parsed?.midi.tracks.filter((t) => !t.isDrums) ?? [];

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">Skladba</div>
          <div className="truncate font-bold">{current.title}</div>
          <div className="truncate text-xs text-stone-500">{current.subtitle}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {!isBuiltIn && (
            <button
              type="button"
              onClick={() => {
                onLoad(builtIn);
                setInfo(null);
              }}
              className="rounded-xl border border-stone-300 px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50"
            >
              ← {builtIn.title}
            </button>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="rounded-xl bg-stone-900 px-3 py-2 text-sm font-semibold text-white shadow hover:bg-stone-800 disabled:opacity-60"
          >
            {busy ? "Berem …" : "Naloži MIDI"}
          </button>
          <input ref={inputRef} type="file" accept=".mid,.midi,audio/midi,audio/x-midi" className="hidden" onChange={onFile} />
        </div>
      </div>

      {parsed && !isBuiltIn && melodicTracks.length > 1 && (
        <label className="mt-3 flex flex-wrap items-center gap-2 text-sm text-stone-600">
          Melodija iz sledi:
          <select
            value={String(track)}
            onChange={(e) => {
              const value = e.target.value === "all" ? "all" : Number(e.target.value);
              setTrack(value);
              build(parsed.midi, parsed.title, value);
            }}
            className="rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm"
          >
            <option value="all">Vse sledi (najvišji glas)</option>
            {melodicTracks.map((t) => (
              <option key={t.index} value={t.index}>
                {t.name} ({t.noteCount} not)
              </option>
            ))}
          </select>
        </label>
      )}

      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      {info && !isBuiltIn && !error && <p className="mt-2 text-xs text-stone-500">{info}</p>}
      {isBuiltIn && (
        <p className="mt-2 text-xs text-stone-500">
          Imaš MIDI datoteko? Naloži jo in aplikacija iz najvišjega glasu naredi vajo za harmoniko B-Es-As. Datoteka
          ostane v tvojem brskalniku. Iz mp3 posnetka MIDI dobiš npr. z orodjem{" "}
          <a href="https://basicpitch.spotify.com" target="_blank" rel="noopener noreferrer" className="underline">
            Basic Pitch
          </a>
          .
        </p>
      )}
    </section>
  );
}
