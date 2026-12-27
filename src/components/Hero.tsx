import { HeroLogo } from "@/components/HeroLogo";
import { Icon } from "@/components/Icon";
import { Logo, Louvres } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { copy, site, telHref, whatsappHref } from "@/content/ar";

// Runs while the HTML is parsed, so the intro state is set before the first paint.
// The intro plays once per browser session and never under reduced motion; on a
// client-side navigation the script does not run, so returning visitors skip it too.
const introBoot = `(function(){try{var h=document.currentScript.parentElement;if(sessionStorage.getItem("yakup-intro-seen")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){h.setAttribute("data-intro","play");sessionStorage.setItem("yakup-intro-seen","1")}}catch(e){}})()`;

export function Hero() {
  return (
    <section className="hero" id="top" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: introBoot }} />
      <Photo
        stem="hero-night"
        alt="برغولا بإضاءة خطية ليلاً من أعمال يعقوب للمظلات"
        sizes="110vw"
        priority
        className="hero-ph"
      />
      {/* The same photo again, reduced to its light sources: this layer is what "switches on". */}
      <Photo stem="hero-night" alt="" sizes="110vw" priority className="hero-led" />
      <div className="hero-shade" />
      <div className="hero-dim" />
      <Louvres />

      <div className="w hero-in">
        <HeroLogo label={copy.logoReplay}>
          <Logo />
        </HeroLogo>
        <p className="hero-kick up d1">
          <i className="slat" />
          {copy.heroKicker}
        </p>
        <h1 className="hero-h up d2">
          {copy.heroTitleLines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <p className="hero-lead up d3">{copy.heroLead}</p>
        <div className="hero-cta up d4">
          <a className="btn" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" />
            {copy.ctaWhatsapp}
          </a>
          <a className="btn btn-ghost" href={telHref(site.phones.secondary)}>
            <Icon name="phone" />
            {copy.ctaCall}
          </a>
        </div>
      </div>

      <nav className="w hero-idx up d5" aria-label={copy.heroIndexLabel}>
        {copy.solutions.map((item, i) => (
          <a key={item.id} href="#solutions" data-pick={i}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            {item.title}
          </a>
        ))}
      </nav>
    </section>
  );
}
