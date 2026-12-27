import { Accent } from "@/components/Accent";
import { copy } from "@/content/ar";

const stagger = ["rv", "rv s1", "rv s2"];

export function Why() {
  return (
    <section className="sec" id="why">
      <div className="w">
        <div className="wy-top rv">
          <div>
            <p className="kick">{copy.nav.why}</p>
            <h2 className="h2">{copy.whyTitle}</h2>
          </div>
          <p className="wy-q">
            <Accent text={copy.whyQuote} accent={copy.whyQuoteAccent} />
          </p>
        </div>
        <ul className="wy">
          {copy.why.map((item, i) => (
            <li className={stagger[i % 3]} key={item.title}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
