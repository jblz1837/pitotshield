export const dynamic = "force-static";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 return [
  { url: "https://pitotshields.com/" },
  { url: "https://pitotshields.com/aircraft-pitot-cover-guide/" },
  { url: "https://pitotshields.com/privacy/" }
 ];
}
