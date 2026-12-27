import { Photo } from "@/components/Photo";
import { copy } from "@/content/ar";

export function About() {
  return (
    <section className="sec" id="about">
      <div className="w ab">
        <div className="ab-txt">
          <p className="kick rv">{copy.aboutTitle}</p>
          <h2 className="h2 rv">{copy.aboutLead}</h2>
          <p className="body-lg rv s1">{copy.aboutBody}</p>
          <dl className="facts rv s2">
            {copy.aboutFacts.map((fact) => (
              <div key={fact.title}>
                <dt>{fact.title}</dt>
                <dd>{fact.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="ab-fig">
          <div className="ab-img cut">
            <Photo
              stem="aluminum-roof"
              alt={copy.aboutAlt}
              sizes="(min-width: 901px) 46vw, 100vw"
              className="rvi"
            />
          </div>
          <figcaption className="ab-quote rv s1">
            <i className="slat" />
            <b>{copy.aboutQuote}</b>
            <span>{copy.aboutQuote2}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
