import { About } from "@/components/About";
import { ContactSection } from "@/components/ContactSection";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { FaqJsonLd } from "@/components/JsonLd";
import { Outro } from "@/components/Outro";
import { Pergolas } from "@/components/Pergolas";
import { Showcase } from "@/components/Showcase";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Spaces } from "@/components/Spaces";
import { Why } from "@/components/Why";
import { Work } from "@/components/Work";
import { assetPath } from "@/lib/asset-path";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/hero-night-800.avif")}
        type="image/avif"
        media="(max-width: 720px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/hero-night-1280.avif")}
        type="image/avif"
        media="(min-width: 721px) and (max-width: 1160px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={assetPath("/img/hero-night-1920.avif")}
        type="image/avif"
        media="(min-width: 1161px)"
        fetchPriority="high"
      />
      <FaqJsonLd />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Showcase />
        <Pergolas />
        <Spaces />
        <Work />
        <Why />
        <Faq />
        <ContactSection />
        <Outro />
      </main>
      <SiteFooter />
    </>
  );
}
