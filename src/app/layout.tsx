import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import { ImageCache } from "@/components/ImageCache";
import { MotionFallback } from "@/components/MotionFallback";
import { JsonLd } from "@/components/JsonLd";
import { copy, site } from "@/content/ar";
import { assetPath } from "@/lib/asset-path";
import "./globals.css";

// Alexandria is a variable font, so one file covers every weight the design uses.
const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-alexandria",
});

export const viewport: Viewport = {
  themeColor: "#151213",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "يعقوب للمظلات | مظلات كهربائية وبرغولات في دمشق",
  description:
    "يعقوب للمظلات في دمشق: برغولات ومظلات كهربائية وأنظمة ألمنيوم متحركة للمنازل والمطاعم والمساحات الخارجية.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "يعقوب للمظلات | مظلات كهربائية وبرغولات في دمشق",
    description:
      "يعقوب للمظلات في دمشق: برغولات ومظلات كهربائية وأنظمة ألمنيوم متحركة للمنازل والمطاعم والمساحات الخارجية.",
    locale: "ar_SY",
    type: "website",
    url: site.url,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "برغولا بإضاءة خطية من أعمال يعقوب للمظلات" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "يعقوب للمظلات | مظلات كهربائية وبرغولات في دمشق",
    description:
      "يعقوب للمظلات في دمشق: برغولات ومظلات كهربائية وأنظمة ألمنيوم متحركة للمنازل والمطاعم والمساحات الخارجية.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: assetPath("/favicon.ico") },
      { url: assetPath("/favicon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: assetPath("/apple-touch-icon.png"),
  },
};

// Runs before first paint. It flags browsers without scroll-driven animations so the
// stylesheet can hold the reveals for the observer in MotionFallback, and it closes the
// mobile menu when one of its links is followed or the page is clicked elsewhere.
const boot = `try{var d=document.documentElement;if(!(window.CSS&&CSS.supports&&CSS.supports("animation-timeline: view()"))&&"IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("io")}catch(e){}document.addEventListener("click",function(e){var t=e.target;if(!t||!t.closest)return;var m=document.querySelector(".hd-menu[open]");if(m&&(t.closest(".hd-drop a")||!t.closest(".hd-menu")))m.open=false});`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={alexandria.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {copy.skip}
        </a>
        <JsonLd />
        <ImageCache />
        <MotionFallback />
        {children}
      </body>
    </html>
  );
}
