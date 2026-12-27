import { ContactForm } from "@/components/ContactForm";
import { copy, site, telHref } from "@/content/ar";

export function ContactSection() {
  return (
    <section className="sec ct" id="contact">
      <div className="w ct-grid">
        <div className="ct-info rv">
          <p className="kick">{copy.nav.contact}</p>
          <h2 className="h2">{copy.contactTitle}</h2>
          <p className="lead">{copy.contactLead}</p>
          <dl className="ct-list">
            <div>
              <dt>{copy.contactPhone}</dt>
              <dd>
                <a href={telHref(site.phones.primary)} dir="ltr">
                  {site.phones.primary}
                </a>
                <a href={telHref(site.phones.secondary)} dir="ltr">
                  {site.phones.secondary}
                </a>
              </dd>
            </div>
            <div>
              <dt>{copy.contactAddress}</dt>
              <dd>
                <span>{site.address}</span>
                <a href={site.maps} target="_blank" rel="noopener noreferrer">
                  {copy.mapsLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt>{copy.contactSocial}</dt>
              <dd>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {site.instagramHandle}
                </a>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {site.facebookHandle}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
