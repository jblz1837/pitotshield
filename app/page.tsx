import type { Metadata } from "next";
import { PitotShieldsHome } from "@/components/PitotShieldsHome";

const title = "PitotShield V2™ SmartCovers™ | Fail-Safe Pitot Covers";
const description = "Heat-activated aircraft pitot tube covers for airline maintenance, MROs and OEM production. Explore fit, technical resources and request a product demonstration.";
const image = "https://pitotshields.com/assets/img_1438-scaled.jpg";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "PitotShields", title, description, images: [{url: image, alt: "PitotShield V2™ SmartCovers™ installed on aircraft pitot probes", width: 1536, height: 2048}] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.degroffaviation.com/#organization", name: "DeGroff Aviation Technologies™", url: "https://www.degroffaviation.com/", logo: "https://pitotshields.com/brand/degroff-logo.webp" },
    { "@type": "WebSite", "@id": "https://pitotshields.com/#website", name: "PitotShields", url: "https://pitotshields.com/", publisher: { "@id": "https://www.degroffaviation.com/#organization" } },
    { "@type": "Product", "@id": "https://pitotshields.com/#product", name: "PitotShield V2™ SmartCovers™", description: "Heat-activated pitot tube covers for compatible turbine aircraft. Designed to disengage approximately 2–5 minutes after compatible pitot heat activation as an additional safeguard.", image, url: "https://pitotshields.com/", manufacturer: {"@id": "https://www.degroffaviation.com/#organization"} }
  ]
};
export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, "\\u003c")}} /><PitotShieldsHome /></>;
}
