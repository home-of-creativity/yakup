import type { ReactNode } from "react";
import { Photo, type PhotoStem } from "@/components/Photo";
import { copy } from "@/content/ar";

type Props = {
  stem: PhotoStem;
  alt: string;
  title: string;
  lead: string;
  actions: ReactNode;
  jumps: { href: string; label: string }[];
};

// The shorter hero of inner pages: same photo treatment as the landing hero, no intro.
export function PageHero({ stem, alt, title, lead, actions, jumps }: Props) {
  return (
    <section className="ph" id="top">
      <Photo stem={stem} alt={alt} sizes="100vw" priority className="ph-img" />
      <div className="ph-shade" />
      <div className="w ph-in">
        <p className="hero-kick">
          <i className="slat" />
          {copy.heroKicker}
        </p>
        <h1 className="ph-h">{title}</h1>
        <p className="hero-lead">{lead}</p>
        <div className="hero-cta">{actions}</div>
      </div>
      <nav className="hero-idx" aria-label={copy.pageSections}>
        {jumps.map((jump, i) => (
          <a key={jump.href} href={jump.href}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            {jump.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
