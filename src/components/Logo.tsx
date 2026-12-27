import { readFileSync } from "node:fs";
import { join } from "node:path";

// The logo is inlined so CSS can animate its parts. Ids become classes because the
// logo appears twice on a page (hero and outro).
const parts: [string, string][] = [
  ['id="intro-shadow"', 'class="lg-sh"'],
  [' id="intro-slats"', ""],
  ['id="slat-1"', 'class="lg-s1"'],
  ['id="slat-2"', 'class="lg-s2"'],
  ['id="slat-3"', 'class="lg-s3"'],
  ['id="intro-wordmark"', 'class="lg-wm"'],
  ['id="intro-arc"', 'class="lg-arc"'],
  ['id="intro-arabic"', 'class="lg-ar"'],
];

const inner = parts.reduce(
  (svg, [from, to]) => svg.replace(from, to),
  readFileSync(join(process.cwd(), "public/brand/logo-intro.svg"), "utf8")
    .replace(/^[\s\S]*?<\/title>/, "")
    .replace(/<\/svg>\s*$/, ""),
);

export function Logo() {
  return <svg viewBox="0 0 205 101.7" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner }} />;
}

export function Louvres() {
  return (
    <div className="cur" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <div className="lv" key={i} />
      ))}
    </div>
  );
}
