import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy & Website Analytics | DeGroff Aviation Technologies™",
  description: "Information about website visitor analytics and how to manage your preferences on PitotShields.com.",
  alternates: { canonical: "/privacy/" },
};
export default function PrivacyPage() {
  return <main className="min-h-screen bg-[#071d30] px-5 py-16 text-slate-100">
    <article className="mx-auto max-w-3xl">
      <a className="text-sm text-amber-300 underline" href="/">← Back to PitotShields.com</a>
      <h1 className="mt-8 text-3xl font-bold">Privacy &amp; website analytics</h1>
      <p className="mt-5 leading-7">DeGroff Aviation Technologies™ uses website analytics to understand how visitors use our website and to improve information about PitotShield V2™ SmartCovers™.</p>
      <h2 className="mt-8 text-xl font-semibold">Optional company visitor analytics</h2>
      <p className="mt-3 leading-7">With your permission, this website loads Apollo website visitor analytics. Apollo may use browser and network information to associate visits with organizations and provide company-interest information, such as pages viewed and engagement. Not every company or visit can be identified. We have configured company-level identification, not individual-contact identification.</p>
      <h2 className="mt-8 text-xl font-semibold">Your choice</h2>
      <p className="mt-3 leading-7">The optional Apollo tracker loads only after you select “Accept company analytics.” Select “Decline” to keep it off. You can reopen “Privacy choices” at the bottom of the website. If you withdraw consent, refresh the page to stop the previously loaded script in your current session.</p>
      <h2 className="mt-8 text-xl font-semibold">Other analytics and inquiries</h2>
      <p className="mt-3 leading-7">The website also uses Google Analytics 4 for traffic measurement. If you submit an inquiry, we use the information you provide to respond to your request. Analytics providers may process technical usage data under their own policies.</p>
      <h2 className="mt-8 text-xl font-semibold">Questions</h2>
      <p className="mt-3 leading-7">For privacy-related questions, email <a className="text-amber-300 underline" href="mailto:jrussell@degroffaviation.com">DeGroff Aviation Technologies™</a>.</p>
    </article>
  </main>;
}
