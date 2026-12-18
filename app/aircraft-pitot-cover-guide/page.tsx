import type { Metadata } from "next";
import Link from "next/link";

const title = "Aircraft Pitot Tube Cover Evaluation Guide | PitotShields";
const description = "A guide for airline, MRO and OEM teams evaluating turbine aircraft pitot covers: contamination prevention, covered pitot events, thermal release and fit checks.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/aircraft-pitot-cover-guide/" },
  openGraph: {type: "website", title, description, url: "/aircraft-pitot-cover-guide/", siteName: "PitotShields"},
  twitter: {card: "summary", title, description}
};
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const questions = [
  ["What is a covered pitot event (COPE)?", "A covered pitot event occurs when a pitot cover remains installed at a time when its removal is required. Keeping track of covers and verifying their removal before operation are essential parts of preventing this error."],
  ["What makes a heat-activated pitot cover different?", "PitotShield V2™ SmartCovers™ use thermal release technology. If compatible pitot heat is inadvertently activated with a cover installed, the cover is designed to disengage approximately 2–5 minutes after heat activation under specified operating conditions. This is a backup safeguard, never a replacement for approved removal procedures."],
  ["How do I check compatibility?", "Record the aircraft model, pitot probe part number and probe dimensions, then compare them with the current technical specification sheet and fit guide. The Standard, Short and Large versions have different dimensional limits. Do not assume compatibility from the aircraft model alone."],
  ["Who should be involved in an evaluation?", "Bring together maintenance engineering, production or completion personnel, ground operations and safety teams as appropriate. Identify an evaluation lead, review the current instructions and obtain any required operator approvals before considering use."]
];
export default function AircraftPitotCoverGuide() {
  return <main className="min-h-screen bg-[#071d30] px-5 py-12 text-slate-100 sm:px-8 lg:py-20">
    <article className="mx-auto max-w-3xl">
      <Link className="text-sm font-bold text-amber-300 underline underline-offset-4" href="/">← PitotShield V2™ SmartCovers™</Link>
      <p className="mt-10 font-bold text-amber-300">DeGroff Aviation Technologies™</p>
      <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">Aircraft pitot tube cover evaluation guide</h1>
      <p className="mt-5 text-lg leading-8 text-slate-200">A practical overview for airline maintenance engineering, MRO facilities and aircraft OEM production and completion teams evaluating air data system protection on turbine aircraft.</p>
      <img src={`${basePath}/assets/img_1438-scaled.jpg`} alt="PitotShield V2™ SmartCovers™ on aircraft pitot probes with remove-before-flight streamers" width={1536} height={2048} className="mt-7 max-h-96 w-full rounded-xl border border-white/20 object-contain" decoding="async" />
      <h2 className="mt-10 text-2xl font-bold">Why protect pitot tubes during ground operations?</h2>
      <p className="mt-3 leading-7 text-slate-200">Pitot probes are important components of an aircraft air data system. Covers provide a physical barrier against foreign material during applicable ground activities. A cover left installed when heat is applied or during operation introduces a different hazard. A cover program must address both contamination protection and reliable removal.</p>
      <h2 className="mt-10 text-2xl font-bold">Questions to ask before evaluating a pitot cover</h2>
      {questions.map(([question, answer])=><section key={question} className="mt-6"><h3 className="text-xl font-bold text-amber-200">{question}</h3><p className="mt-2 leading-7 text-slate-200">{answer}</p></section>)}
      <aside className="mt-8 rounded-xl border border-amber-300/50 bg-[#0c293f] p-5"><p className="font-bold text-amber-200">Important safety note</p><p className="mt-2 leading-7">Always remove covers before flight or application of pitot heat and follow approved aircraft and product procedures. Heat-activated release is a backup, not a substitute for required removal or verification checks. This overview is not an operating instruction.</p></aside>
      <h2 className="mt-10 text-2xl font-bold">Technical resources and next steps</h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-200">
        <li><Link className="text-amber-300 underline" href="/#resources">View technical specifications and the current user instruction manual</Link>.</li>
        <li><Link className="text-amber-300 underline" href="/#demo">Watch real product and installation/removal demonstrations</Link>.</li>
        <li><Link className="text-amber-300 underline" href="/#roi">Review the illustrative maintenance and production cost analysis</Link>.</li>
        <li><a className="text-amber-300 underline" href="https://www.degroffaviation.com/pitotshield-v2/">Explore the manufacturer’s product specifications, fit guide and catalog</a>.</li>
      </ul>
      <div className="mt-10 rounded-xl border border-white/20 bg-[#0c293f] p-6"><h2 className="text-2xl font-bold">Discuss your aircraft and evaluation requirements</h2><p className="mt-3 leading-7 text-slate-200">Share your aircraft type, pitot probe part number and evaluation lead with DeGroff Aviation Technologies™.</p><Link className="mt-5 inline-block rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-900" href="/#contact">Request a live demonstration</Link></div>
    </article>
  </main>;
}
