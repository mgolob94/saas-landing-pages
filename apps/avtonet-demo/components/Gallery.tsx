"use client";

import { useState } from "react";
import CarImage from "./CarImage";
import type { Body } from "@/lib/data";

const VIEWS = ["Pogled s strani", "Druga stran", "V studiu", "Na prostem", "Detajl"];

export default function Gallery({ color, body, title }: { color: string; body: Body; title: string }) {
  const [active, setActive] = useState(0);
  const go = (d: number) => setActive((a) => (a + d + VIEWS.length) % VIEWS.length);

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-200">
        <CarImage color={color} body={body} variant={active} label={`${title}: ${VIEWS[active]}`} />
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Prejšnja slika"
          className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-lg shadow hover:bg-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Naslednja slika"
          className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-lg shadow hover:bg-white"
        >
          ›
        </button>
        <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
          {active + 1} / {VIEWS.length} · ilustracija
        </span>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        {VIEWS.map((v, i) => (
          <button
            key={v}
            type="button"
            onClick={() => setActive(i)}
            aria-label={v}
            aria-current={i === active}
            className={`aspect-[16/10] overflow-hidden rounded-lg ring-2 transition ${
              i === active ? "ring-brand-600" : "ring-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <CarImage color={color} body={body} variant={i} label={v} />
          </button>
        ))}
      </div>
    </div>
  );
}
