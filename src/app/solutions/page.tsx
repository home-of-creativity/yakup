import type { Metadata } from "next";
import { Awnings } from "@/components/Awnings";
import { ContactSection } from "@/components/ContactSection";
import { Icon } from "@/components/Icon";
import { Outro } from "@/components/Outro";
import { PageHero } from "@/components/PageHero";
import { Pergolas } from "@/components/Pergolas";
import { Showcase } from "@/components/Showcase";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Spaces } from "@/components/Spaces";
import { Work } from "@/components/Work";
import { copy, site, whatsappHref } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";

export const metadata: Metadata = {
  title: `${copy.solutionsPageTitle} | ${site.name}`,
  description: copy.solutionsPageMeta,
  alternates: { canonical: "/solutions/" },
  openGraph: {
    title: `${copy.solutionsPageTitle} | ${site.name}`,
    description: copy.solutionsPageMeta,
    locale: "ar_SY",
    type: "website",
    url: `${site.url}/solutions/`,
    images: [{ url: "/og-solutions.jpg", width: 1200, height: 630, alt: "نظام ألمنيوم متحرك من أعمال يعقوب للمظلات" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${copy.solutionsPageTitle} | ${site.name}`,
    description: copy.solutionsPageMeta,
    images: ["/og-solutions.jpg"],
  },
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: copy.solutionsPageTitle,
  description: copy.solutionsPageMeta,
  url: `${site.url}/solutions/`,
  inLanguage: "ar",
  isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  about: copy.solutions.map((item) => ({
    "@type": "Service",
    name: item.title,
    description: item.body,
    provider: { "@id": `${site.url}/#business` },
    areaServed: site.city,
  })),
};

export default function SolutionsPage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/aluminum-roof-640.avif")}
        type="image/avif"
        media="(max-width: 900px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/aluminum-roof-960.avif")}
        type="image/avif"
        media="(min-width: 901px)"
        fetchPriority="high"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <PageHero
          stem="aluminum-roof"
          alt="نظام ألمنيوم متحرك من أعمال يعقوب للمظلات"
          title={copy.solutionsPageTitle}
          lead={copy.solutionsPageLead}
          actions={
            <>
              <a className="btn" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" />
                {copy.ctaWhatsapp}
              </a>
              <a className="btn btn-ghost" href="#work">
                {copy.nav.work}
              </a>
            </>
          }
          jumps={[
            { href: "#solutions", label: copy.jumpSolutions },
            { href: "#services", label: copy.jumpServices },
            { href: "#work", label: copy.jumpWork },
          ]}
        />
        <Showcase />
        <Pergolas id="services" />
        <Awnings />
        <Spaces />
        <Work />
        <ContactSection />
        <Outro />
      </main>
      <SiteFooter />
    </>
  );
}
