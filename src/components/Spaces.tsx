import { Icon, type IconName } from "@/components/Icon";
import { copy } from "@/content/ar";

// One icon per entry of copy.spaces, in the same order.
const icons: IconName[] = ["home", "tree", "pool", "dine", "car", "roof"];

export function Spaces() {
  return (
    <section className="sec sp" id="spaces">
      <div className="w sp-wrap">
        <div className="head rv">
          <p className="kick">{copy.spacesTitle}</p>
          <h2 className="h2">{copy.spacesHeading}</h2>
          <p className="lead">{copy.spacesLead}</p>
        </div>
        <div className="sp-grid rv s1">
          {copy.spaces.map((space, i) => (
            <article className="sp-it" key={space.title}>
              <Icon name={icons[i] ?? "home"} />
              <h3>{space.title}</h3>
              <p>{space.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
