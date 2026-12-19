"use client";

import type { PointerEvent as ReactPointerEvent } from "react";
import {
  BASS_BUTTONS,
  DIRECTION_LABEL,
  TREBLE_ROWS,
  noteName,
  pcName,
  type BassButton,
  type Direction,
  type TrebleButton,
} from "@/lib/accordion";

export type LabelMode = "notes" | "keys";

export interface InstrumentProps {
  direction: Direction;
  pressed: ReadonlySet<string>;
  /** Strong highlight: the button to press next. */
  targets: ReadonlySet<string>;
  /** Soft highlight: accompanying basses. */
  hints: ReadonlySet<string>;
  /** Buttons currently sounding during auto-play. */
  active: ReadonlySet<string>;
  labelMode: LabelMode;
  onPress: (id: string) => void;
  onRelease: (id: string) => void;
  onToggleDirection: () => void;
}

export const ROW_COLORS = ["bg-amber-400", "bg-sky-400", "bg-rose-400"];

function pointerHandlers(id: string, onPress: (id: string) => void, onRelease: (id: string) => void) {
  return {
    onPointerDown: (e: ReactPointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      onPress(id);
    },
    onPointerUp: () => onRelease(id),
    onPointerCancel: () => onRelease(id),
    onLostPointerCapture: () => onRelease(id),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  };
}

function stateClasses(id: string, props: InstrumentProps): string {
  if (props.pressed.has(id) || props.active.has(id)) {
    return "translate-y-[2px] shadow-[inset_0_3px_6px_rgba(0,0,0,0.45),0_0_14px_4px_rgba(253,224,71,0.85)]";
  }
  if (props.targets.has(id)) {
    return "ring-4 ring-yellow-300 ring-offset-2 ring-offset-transparent animate-pulse shadow-[0_3px_0_rgba(0,0,0,0.5)]";
  }
  if (props.hints.has(id)) {
    return "ring-2 ring-emerald-300/80 shadow-[0_3px_0_rgba(0,0,0,0.5)]";
  }
  return "shadow-[0_3px_0_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.35)]";
}

function TrebleKey({ button, props }: { button: TrebleButton; props: InstrumentProps }) {
  const { direction, labelMode } = props;
  const label = `${noteName(button.push)} stisk, ${noteName(button.pull)} poteg`;
  return (
    <button
      type="button"
      aria-label={`Gumb ${button.index + 1}: ${label}`}
      className={`pearl relative flex size-10 shrink-0 touch-none select-none flex-col items-center justify-center rounded-full leading-none transition-[transform,box-shadow] duration-75 sm:size-12 xl:size-[3.25rem] ${stateClasses(button.id, props)}`}
      {...pointerHandlers(button.id, props.onPress, props.onRelease)}
    >
      {labelMode === "notes" ? (
        <>
          <span
            className={`text-[10px] sm:text-xs ${direction === "push" ? "font-extrabold text-stone-900" : "text-stone-400"}`}
          >
            {noteName(button.push)}
          </span>
          <span className="my-[1px] h-px w-3 bg-stone-400/60" />
          <span
            className={`text-[10px] sm:text-xs ${direction === "pull" ? "font-extrabold text-stone-900" : "text-stone-400"}`}
          >
            {noteName(button.pull)}
          </span>
        </>
      ) : (
        <span className="text-[11px] font-bold text-stone-700 sm:text-sm">{button.key}</span>
      )}
    </button>
  );
}

function BassKey({ button, props }: { button: BassButton; props: InstrumentProps }) {
  const { direction, labelMode } = props;
  const isChord = button.kind === "chord";
  return (
    <button
      type="button"
      aria-label={`${isChord ? "Akord" : "Bas"} ${pcName(button.push)} stisk, ${pcName(button.pull)} poteg`}
      className={`relative flex size-10 shrink-0 touch-none select-none flex-col items-center justify-center rounded-full leading-none transition-[transform,box-shadow] duration-75 sm:size-12 xl:size-[3.25rem] ${
        isChord ? "pearl-dark" : "pearl"
      } ${stateClasses(button.id, props)}`}
      {...pointerHandlers(button.id, props.onPress, props.onRelease)}
    >
      {labelMode === "notes" ? (
        <span className="flex items-baseline gap-0.5 text-[10px] sm:text-xs">
          <span className={direction === "push" ? "font-extrabold" : "opacity-40"}>{pcName(button.push)}</span>
          <span className="opacity-40">/</span>
          <span className={direction === "pull" ? "font-extrabold" : "opacity-40"}>{pcName(button.pull)}</span>
        </span>
      ) : (
        <span className="text-xs font-bold">{button.key}</span>
      )}
      <span className="mt-0.5 text-[8px] uppercase tracking-wide opacity-60">{isChord ? "akord" : "bas"}</span>
    </button>
  );
}

function Bellows({ direction, onToggle }: { direction: Direction; onToggle: () => void }) {
  const folds = Array.from({ length: 9 });
  const squeezed = direction === "push";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Meh: ${DIRECTION_LABEL[direction]}. Klikni za menjavo smeri.`}
      className="group relative flex w-9 shrink-0 items-center justify-center overflow-hidden sm:w-20 lg:w-28"
    >
      <div
        className="flex h-[94%] w-full flex-row transition-transform duration-700 ease-in-out"
        style={{ transform: `scaleX(${squeezed ? 0.55 : 1})` }}
      >
        {folds.map((_, i) => (
          <div key={i} className={`flex-1 border-x border-black/40 ${i % 2 === 0 ? "fold-a" : "fold-b"}`} />
        ))}
      </div>
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="whitespace-nowrap rounded-full bg-black/75 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg ring-1 ring-white/20 [writing-mode:vertical-rl] sm:px-3 sm:text-xs sm:[writing-mode:horizontal-tb]">
          {direction === "push" ? "→ Stisk ←" : "← Poteg →"}
        </span>
      </span>
    </button>
  );
}

function TrebleSide(props: InstrumentProps) {
  return (
    <div className="wood flex flex-col rounded-2xl px-1.5 py-2 shadow-inner sm:px-3 sm:py-3">
      <div className="mb-1.5 text-center text-[9px] font-semibold uppercase tracking-widest text-amber-100/70 sm:text-xs">
        Desna roka
      </div>
      <div className="flex justify-center gap-1.5 sm:gap-2.5">
        {TREBLE_ROWS.map((row, r) => (
          <div key={row.name} className="flex flex-col items-center gap-1.5 sm:gap-2">
            <span className="flex h-6 flex-col items-center text-[10px] font-bold leading-none text-amber-100/90 sm:text-xs">
              <span className={`mb-1 size-2 rounded-full ${ROW_COLORS[r]}`} />
              {row.tonic}
            </span>
            <div className={`flex flex-col gap-1.5 sm:gap-2 ${r === 1 ? "pt-5 sm:pt-6" : ""}`}>
              {row.buttons.map((b) => (
                <TrebleKey key={b.id} button={b} props={props} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2 text-center text-[9px] text-amber-100/60 sm:text-[11px]">↑ nizki · visoki ↓</div>
    </div>
  );
}

function BassSide(props: InstrumentProps) {
  const basses = BASS_BUTTONS.filter((b) => b.kind === "bass");
  const chords = BASS_BUTTONS.filter((b) => b.kind === "chord");
  return (
    <div className="wood flex flex-col justify-center rounded-2xl px-1.5 py-2 shadow-inner sm:px-3">
      <div className="mb-2 text-center text-[9px] font-semibold uppercase tracking-widest text-amber-100/70 sm:text-xs">
        Leva roka
      </div>
      <div className="flex justify-center gap-1.5 sm:gap-2.5">
        {[chords, basses].map((group, g) => (
          <div key={g} className="flex flex-col gap-2 sm:gap-3">
            {group.map((b) => (
              <BassKey key={b.id} button={b} props={props} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Instrument(props: InstrumentProps) {
  return (
    <div className="flex items-stretch justify-center gap-1.5 rounded-[1.75rem] bg-gradient-to-b from-stone-800 to-stone-950 p-1.5 shadow-2xl ring-1 ring-black/40 sm:gap-3 sm:p-3">
      <BassSide {...props} />
      <Bellows direction={props.direction} onToggle={props.onToggleDirection} />
      <TrebleSide {...props} />
    </div>
  );
}
