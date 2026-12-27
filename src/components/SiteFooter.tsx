"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { copy, site, telHref } from "@/content/ar";

export function SiteFooter() {
  const here = usePathname().startsWith("/solutions") ? "/solutions/" : "/";
  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/#about", label: copy.nav.about },
    { href: "/solutions/", label: copy.nav.solutions },
    { href: `${here}#work`, label: copy.nav.work },
    { href: "/#why", label: copy.nav.why },
    { href: "/#faq", label: copy.nav.faq },
    { href: `${here}#contact`, label: copy.nav.contact },
  ];

  return (
    <footer className="ft">
      <div className="w ft-grid">
        <div className="ft-brand">
          <p>
            {site.name} | {site.brand}
          </p>
          <p>{copy.footerLead}</p>
        </div>

        <nav aria-label={copy.footerNav}>
          <h2>{copy.footerNav}</h2>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2>{copy.footerContact}</h2>
          <div className="ft-c">
            <a href={site.maps} target="_blank" rel="noopener noreferrer">
              {site.address}
            </a>
            <div className="row">
              <a href={telHref(site.phones.primary)} dir="ltr">
                {site.phones.primary}
              </a>
              <a href={telHref(site.phones.secondary)} dir="ltr">
                {site.phones.secondary}
              </a>
            </div>
            <div className="row">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" dir="ltr">
                {site.instagramHandle}
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" dir="ltr">
                {site.facebookHandle}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="w ft-bot">
        <p>{copy.footerNote}</p>
        <p>{site.tagline}</p>
      </div>
    </footer>
  );
}
