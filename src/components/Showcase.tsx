"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { copy, whatsappAbout } from "@/content/ar";

const num = (i: number) => String(i + 1).padStart(2, "0");

// The four solutions as one stage: tabs on top, the photo and the text swap in place.
// Which one is showing lives in data-p; the stylesheet does the rest.
export function Showcase() {
  const [current, setCurrent] = useState(0);
  const items = copy.solutions;

  // Links elsewhere on the page (the hero index) can preselect a solution with data-pick.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("[data-pick]");
      const picked = Number(link?.getAttribute("data-pick"));
      if (link && picked >= 0 && picked < items.length) setCurrent(picked);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [items.length]);

  return (
    <section className="sec sol" id="solutions">
      <div className="w pr" data-p={current}>
        <div className="head rv">
          <p className="kick">{copy.nav.solutions}</p>
          <h2 className="h2">{copy.solutionsTitle}</h2>
          <p className="lead">{copy.solutionsLead}</p>
        </div>

        <div className="pt-row rv s1">
          {items.map((item, i) => (
            <button
              key={item.id}
              className={`pt pt${i}`}
              type="button"
              onClick={() => setCurrent(i)}
              aria-pressed={current === i}
            >
              <b>{num(i)}</b>
              <span>{item.title}</span>
            </button>
          ))}
        </div>

        <div className="pr-stage">
          <div className="pr-media cut rvi">
            {items.map((item, i) => (
              <Photo
                key={item.id}
                stem={item.image}
                alt={item.alt}
                sizes="(min-width: 901px) 56vw, 100vw"
                className={`pi pi${i}`}
                framed
              />
            ))}
            <p className="pr-count" aria-hidden="true">
              {items.map((item, i) => (
                <b key={item.id} className={`pc${i}`}>
                  {num(i)}
                </b>
              ))}
              / {num(items.length - 1)}
            </p>
          </div>

          <div className="pr-info">
            {items.map((item, i) => (
              <div key={item.id} className={`pp pp${i}`}>
                <h3>{item.title}</h3>
                <p>{item.details}</p>
                <ul className="pts">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a className="btn" href={whatsappAbout(item.title)} target="_blank" rel="noopener noreferrer">
                  <Icon name="chat" />
                  {copy.ctaWhatsapp}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
