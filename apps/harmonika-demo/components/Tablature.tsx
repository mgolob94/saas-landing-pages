"use client";

import { findTreble, noteName, pcName } from "@/lib/accordion";
import type { Arrangement, Song } from "@/lib/song";
import { ROW_COLORS } from "./Instrument";

interface TablatureProps {
  song: Song;
  arrangement: Arrangement;
  currentStep: number;
  onSelectStep?: (step: number) => void;
}

/**
 * Simplified "Griffschrift": each note shows its row (colour), button number and
 * bellows direction. Pull bars are underlined, like in printed accordion tabs.
 */
export function Tablature({ song, arrangement, currentStep, onSelectStep }: TablatureProps) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-bold">
          {song.title} <span className="font-normal text-stone-500">· tabulatura</span>
        </h2>
        <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500">
          {["B", "Es", "As"].map((t, r) => (
            <span key={t} className="flex items-center gap-1">
              <span className={`size-2.5 rounded-full ${ROW_COLORS[r]}`} /> {r + 1}. vrsta ({t})
            </span>
          ))}
          <span>
            <b>→←</b> stisk · <b>←→</b> poteg
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {arrangement.bars.map((plan) => {
          const steps = arrangement.steps.filter((s) => s.bar === plan.bar);
          const isPull = plan.direction === "pull";
          return (
            <div
              key={plan.bar}
              className={`rounded-xl border p-2 ${isPull ? "border-stone-800/30 bg-stone-50" : "border-red-200 bg-red-50/40"}`}
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-stone-500">
                <span>Takt {plan.bar + 1}</span>
                <span className="font-semibold">
                  {pcName(song.bars[plan.bar].chord)} · {isPull ? "←→" : "→←"}
                </span>
              </div>
              <div className="flex gap-1">
                {steps.map((s) => {
                  const button = findTreble(s.buttonId)!;
                  const isCurrent = s.step === currentStep;
                  const isDone = currentStep >= 0 && s.step < currentStep;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      disabled={!onSelectStep}
                      onClick={() => onSelectStep?.(s.step)}
                      style={{ flexGrow: s.beats }}
                      className={`flex min-w-0 basis-0 flex-col items-center rounded-lg px-1 py-1 text-center transition ${
                        isCurrent
                          ? "bg-yellow-300 text-stone-900 shadow ring-2 ring-yellow-500"
                          : isDone
                            ? "bg-white text-stone-400"
                            : "bg-white text-stone-800"
                      } ${onSelectStep ? "cursor-pointer hover:ring-1 hover:ring-stone-300" : "cursor-default"}`}
                    >
                      <span className="flex items-center gap-1 text-sm font-bold">
                        <span className={`size-2 rounded-full ${ROW_COLORS[button.row]}`} />
                        <span className={isPull ? "underline decoration-2 underline-offset-2" : ""}>
                          {button.index + 1}
                        </span>
                      </span>
                      <span className="text-[10px]">{noteName(s.midi)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-stone-500">
        Številka pomeni gumb v vrsti (šteto od zgoraj). Podčrtano pomeni poteg. Basi: 1. dobo bas, 2. in 3. dobo akord
        (um-pa-pa).
      </p>
    </section>
  );
}
