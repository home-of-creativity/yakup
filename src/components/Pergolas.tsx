"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { copy } from "@/content/ar";

// The whole section follows the toggle: night is the default, day swaps the photo and the palette.
export function Pergolas({ id = "pergolas" }: { id?: string }) {
  const [mood, setMood] = useState<"day" | "night">("night");

  return (
    <section className="sec pg" id={id} data-mood={mood}>
      <div className="w pg-grid">
        <div className="pg-text">
          <div className="head rv">
            <p className="kick">{copy.pergolaKicker}</p>
            <h2 className="h2">{copy.pergolaTitle}</h2>
            <p className="lead">{copy.pergolaLead}</p>
          </div>
          <ul className="pg-list rv s1">
            {copy.pergolaPoints.map((point, i) => (
              <li key={point.title}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="pg-view rv s1">
          <div className="pg-frame">
            <Photo
              stem="aluminum-roof"
              alt={copy.dayAlt}
              sizes="(min-width: 901px) 42vw, 100vw"
              className="pg-day"
            />
            <Photo
              stem="night-wide"
              alt={copy.nightAlt}
              sizes="(min-width: 901px) 42vw, 100vw"
              className="pg-night"
              framed
            />
          </div>
          <div className="tg" role="group" aria-label={copy.moodLabel}>
            <button className="tg-d" type="button" onClick={() => setMood("day")} aria-pressed={mood === "day"}>
              <Icon name="sun" />
              {copy.dayLabel}
            </button>
            <button className="tg-n" type="button" onClick={() => setMood("night")} aria-pressed={mood === "night"}>
              <Icon name="moon" />
              {copy.nightLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
