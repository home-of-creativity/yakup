"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icon";
import { copy, site, whatsappHref } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

function navLinks(pathname: string) {
  const here = pathname.startsWith("/solutions") ? "/solutions/" : "/";
  return [
    { href: "/#about", label: copy.nav.about },
    { href: "/solutions/", label: copy.nav.solutions },
    { href: `${here}#work`, label: copy.nav.work },
    { href: "/#why", label: copy.nav.why },
    { href: "/#faq", label: copy.nav.faq },
    { href: `${here}#contact`, label: copy.nav.contact },
  ];
}

export function SiteHeader() {
  const links = navLinks(usePathname());

  return (
    <header className="hd">
      <div className="hd-fade">
        <div className="hd-bar">
          <div className="w hd-row">
            <Link className="hd-brand" href="/" aria-label={site.name}>
              <img src={assetPath("/brand/logo-mark.svg")} alt="" width={52} height={38} />
            </Link>
            <nav className="hd-nav" aria-label={copy.navMain}>
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="hd-end">
              <a
                className="btn btn-sm hd-cta"
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.ctaWhatsapp}
              >
                <Icon name="chat" />
                <span>{copy.ctaWhatsapp}</span>
              </a>
              <details className="hd-menu">
                <summary aria-label={copy.menuOpen}>
                  <Icon name="menu" />
                </summary>
                <nav className="hd-drop" aria-label={copy.navMobile}>
                  <Link href="/">{copy.nav.home}</Link>
                  {links.map((link) => (
                    <Link key={link.href} href={link.href}>
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </details>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
