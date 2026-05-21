"use client";

import { useEffect, useMemo, useState } from "react";
import type { Tournament } from "@/lib/types";

export function TournamentCarousel({ tournaments }: { tournaments: Tournament[] }) {
  const activeTournaments = useMemo(() => tournaments.slice(0, 5), [tournaments]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || activeTournaments.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % activeTournaments.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [activeTournaments.length, paused]);

  if (!activeTournaments.length) return null;

  return (
    <div
      className="mt-10 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex touch-pan-x transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {activeTournaments.map((tournament) => (
          <article key={tournament.id} className="min-w-full px-1 sm:px-2">
            <div className="grid overflow-hidden border border-black/10 bg-black text-white lg:grid-cols-[1.08fr_0.92fr]">
              <div className="aspect-[16/11] overflow-hidden bg-black sm:aspect-[16/10] lg:h-full lg:min-h-[390px]">
                <img
                  src={tournament.image}
                  alt={tournament.name}
                  className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-black uppercase text-vanta-blue">
                    {tournament.location} / {tournament.year}
                  </p>
                  <h3 className="display-text mt-3 text-3xl sm:text-5xl">{tournament.name}</h3>
                  <p className="mt-4 text-base leading-7 text-white/62">{tournament.description}</p>
                </div>
                <div className="mt-8 flex gap-2">
                  {activeTournaments.map((item, itemIndex) => (
                    <button
                      key={item.id}
                      aria-label={`Ver torneo ${itemIndex + 1}`}
                      onClick={() => setIndex(itemIndex)}
                      className={`h-2.5 flex-1 transition ${itemIndex === index ? "bg-vanta-blue" : "bg-white/20"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2 hide-scrollbar sm:hidden">
        {activeTournaments.map((tournament, itemIndex) => (
          <button
            key={tournament.id}
            onClick={() => setIndex(itemIndex)}
            className={`min-w-28 border px-3 py-2 text-xs font-black uppercase ${
              itemIndex === index ? "border-black bg-black text-white" : "border-black/10 text-black/55"
            }`}
          >
            {tournament.name}
          </button>
        ))}
      </div>
    </div>
  );
}
