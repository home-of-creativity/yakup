import { Accent } from "@/components/Accent";
import { Icon } from "@/components/Icon";
import { Logo, Louvres } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { copy, site, telHref, whatsappHref } from "@/content/ar";

// The intro in reverse: as the section scrolls in, the louvres close over the photo
// and the logo assembles on top of them.
export function Outro() {
  return (
    <section className="out on-dark" aria-label={site.name}>
      <Photo stem="hero-night" alt="" sizes="100vw" className="out-ph" />
      <Louvres />
      <div className="w out-in">
        <div className="lg" role="img" aria-label={site.name}>
          <Logo />
        </div>
        <p className="out-tag ov">
          <Accent text={site.tagline} accent={copy.taglineAccent} />
        </p>
        <div className="out-cta ov">
          <a className="btn" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" />
            {copy.ctaWhatsapp}
          </a>
          <a className="btn btn-ghost" href={telHref(site.phones.primary)}>
            <Icon name="phone" />
            {copy.ctaCallPrimary}
          </a>
        </div>
      </div>
    </section>
  );
}
