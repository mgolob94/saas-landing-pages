"use client";

import { useState } from "react";

interface YouTubePlayAlongProps {
  videoId: string;
  title: string;
  artist: string;
}

/**
 * Click-to-load YouTube player: nothing is loaded from YouTube (and no cookies are
 * set) until the visitor presses play. Uses the privacy-enhanced nocookie domain.
 */
export function YouTubePlayAlong({ videoId, title, artist }: YouTubePlayAlongProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-bold">
          Igraj ob originalu: {artist}, {title}
        </h2>
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-red-700 hover:underline"
        >
          Odpri na YouTubu ↗
        </a>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-stone-900">
        {loaded ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
            title={`${artist}: ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group absolute inset-0 flex items-center justify-center"
            aria-label={`Predvajaj ${artist}: ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              className="absolute inset-0 size-full object-cover opacity-80 transition group-hover:opacity-100"
              loading="lazy"
            />
            <span className="relative flex size-16 items-center justify-center rounded-2xl bg-red-600 text-2xl text-white shadow-xl transition group-hover:scale-105">
              ▶
            </span>
          </button>
        )}
      </div>

      <p className="mt-3 text-sm text-stone-600">
        Zaženi posnetek, preklopi zgoraj na <b>Prosto igranje</b> in poskusi melodijo poiskati po posluhu. Ker
        harmonika na strani igra sproti v brskalniku, lahko hkrati poslušaš original in igraš zraven.
      </p>
    </section>
  );
}
