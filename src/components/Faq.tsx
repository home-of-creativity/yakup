import { Icon } from "@/components/Icon";
import { copy, whatsappHref } from "@/content/ar";

export function Faq() {
  return (
    <section className="sec fq-sec" id="faq">
      <div className="w fq-grid">
        <div className="fq-side rv">
          <p className="kick">{copy.nav.faq}</p>
          <h2 className="h2">{copy.faqTitle}</h2>
          <a className="tl" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            {copy.ctaWhatsapp}
            <Icon name="arrow" />
          </a>
        </div>
        <div className="fq rv s1">
          {copy.faqs.map((item, i) => (
            // A shared name makes the group exclusive: opening one answer closes the others.
            <details name="faq" open={i === 0} key={item.q}>
              <summary>
                <h3>{item.q}</h3>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
