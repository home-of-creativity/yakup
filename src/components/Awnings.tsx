import { Photo } from "@/components/Photo";
import { copy } from "@/content/ar";

export function Awnings() {
  return (
    <section className="sec" id="awnings">
      <div className="w aw">
        <div className="aw-img cut">
          <Photo
            stem="garden-awning"
            alt={copy.awningAlt}
            sizes="(min-width: 901px) 40vw, 100vw"
            className="rvi"
          />
        </div>
        <div>
          <div className="rv">
            <p className="kick">{copy.solutions[1].title}</p>
            <h2 className="h2">{copy.awningTitle}</h2>
            <p className="lead">{copy.awningLead}</p>
          </div>
          <ul className="wy one">
            {copy.awningItems.map((item, i) => (
              <li className="rv s1" key={item.title}>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
