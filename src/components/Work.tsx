import { Icon } from "@/components/Icon";
import { Photo, type PhotoStem } from "@/components/Photo";
import { copy, site } from "@/content/ar";

// Where each project sits in the mosaic (see .wk in globals.css): "a" is the tall tile,
// "b" the wide one. Tiles are numbered in this order.
const areas: Partial<Record<PhotoStem, string>> = {
  "night-wide": "a",
  "restaurant-day": "b",
  "aluminum-roof": "c",
  "garden-awning": "d",
  "pergola-night": "e",
  carport: "f",
};

const tiles = [...copy.gallery].sort((x, y) => (areas[x.stem] ?? "z").localeCompare(areas[y.stem] ?? "z"));

export function Work() {
  return (
    <section className="sec wk-sec on-dark" id="work">
      <div className="w">
        <div className="wk-head rv">
          <div>
            <p className="kick">{copy.nav.work}</p>
            <h2 className="h2">{copy.workTitle}</h2>
            <p className="lead">{copy.workLead}</p>
          </div>
          <a className="tl" href={site.instagram} target="_blank" rel="noopener noreferrer">
            {copy.workMore} <span dir="ltr">{site.instagramHandle}</span>
            <Icon name="arrow" />
          </a>
        </div>

        <div className="wk">
          {tiles.map((tile, i) => (
            <figure
              className={i % 2 ? "wt rv s1" : "wt rv"}
              style={{ gridArea: areas[tile.stem] }}
              key={tile.stem}
            >
              <Photo
                stem={tile.stem}
                alt={tile.alt}
                sizes={
                  areas[tile.stem] === "b"
                    ? "(min-width: 641px) 50vw, 100vw"
                    : "(min-width: 901px) 25vw, (min-width: 641px) 50vw, 100vw"
                }
                framed
              />
              <figcaption>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{tile.title}</h3>
                <p>
                  <span>{tile.body}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
