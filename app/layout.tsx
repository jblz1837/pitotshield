import type { Metadata } from "next";
import "./globals.css";
import Analytics from "@/components/Analytics";
import VisitorConsent from "@/components/VisitorConsent";
export const metadata: Metadata = {
 title: "PitotShield V2™ SmartCovers™ | Fail-Safe Pitot Covers",
 description: "Heat-activated aircraft pitot tube covers for airline maintenance, MROs and OEM production. Explore fit, technical resources and request a product demonstration.",
 metadataBase: new URL("https://pitotshields.com"),
 verification: { google: "MDMaD2z9tcdfQMg9yo7mh4klVZfmXCmkPRsIkj5FBwY" },
 icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
 robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><head><script dangerouslySetInnerHTML={{ __html: `(function(){
 var key="dat_company_visitor_consent_v1";
 var activated=false;
 function initApollo(){
   if(activated)return;
   activated=true;
   var n=Math.random().toString(36).substring(7),o=document.createElement("script");
   o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n;
   o.async=true;o.defer=true;
   o.onload=function(){if(window.trackingFunctions)window.trackingFunctions.onLoad({appId:"6b0d527504dbf100142b769a"});};
   document.head.appendChild(o);
 }
 try { if(window.localStorage.getItem(key)==="accept")initApollo(); }catch(e){}
 window.addEventListener("dat-apollo-consent-granted",initApollo);
})();` }} /></head><body className="antialiased">{children}<Analytics /><VisitorConsent /></body></html>; }
