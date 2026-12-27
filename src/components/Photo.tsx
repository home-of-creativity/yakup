import type { CSSProperties } from "react";
import { assetPath } from "@/lib/asset-path";

export const media = {
  "hero-night": { widths: [800, 1280, 1920], width: 800, height: 566 },
  "pergola-night": { widths: [640, 1080], width: 1080, height: 1037 },
  "night-wide": { widths: [640, 1080], width: 1080, height: 1401 },
  restaurant: { widths: [640, 1080], width: 1080, height: 1344 },
  "restaurant-day": { widths: [640, 1080], width: 1080, height: 510 },
  "aluminum-roof": { widths: [640, 960], width: 960, height: 540 },
  "install-team": { widths: [540], width: 540, height: 701 },
  "garden-awning": { widths: [540], width: 540, height: 692 },
  carport: { widths: [540], width: 540, height: 274 },
  remote: { widths: [540], width: 540, height: 288 },
  "install-field": { widths: [540], width: 540, height: 575 },
} as const;

export type PhotoStem = keyof typeof media;

// How each photo is framed when it is cropped to a tile: the focal point, and whether
// its right edge is trimmed (two night shots have a blurred hand there).
export const framing: Partial<Record<PhotoStem, { focus: string; trim?: boolean }>> = {
  "pergola-night": { focus: "50% 30%", trim: true },
  "night-wide": { focus: "50% 30%", trim: true },
  "restaurant-day": { focus: "50% 55%" },
  "aluminum-roof": { focus: "50% 42%" },
  "garden-awning": { focus: "50% 20%" },
  carport: { focus: "50% 16%" },
};

type PhotoProps = {
  stem: PhotoStem;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Crop with the photo's own focal point (see `framing`). */
  framed?: boolean;
};

export function Photo({ stem, alt, sizes, priority = false, className, style, framed = false }: PhotoProps) {
  const { widths, width, height } = media[stem];
  const fallback = widths[widths.length - 1];
  const avif = widths.map((w) => `${assetPath(`/img/${stem}-${w}.avif`)} ${w}w`).join(", ");
  const webp = widths.map((w) => `${assetPath(`/img/${stem}-${w}.webp`)} ${w}w`).join(", ");
  const frame = framed ? framing[stem] : undefined;
  const classes = [className, frame?.trim ? "hx" : ""].filter(Boolean).join(" ") || undefined;

  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={assetPath(`/img/${stem}-${fallback}.webp`)}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={classes}
        style={frame ? { objectPosition: frame.focus, ...style } : style}
        aria-hidden={alt === "" ? true : undefined}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
