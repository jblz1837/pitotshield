const applications = [
  { title: "Aircraft OEMs", description: "Pitot protection for production, completion, and delivery operations." },
  { title: "MRO Facilities", description: "Help avoid burned pitot tube covers, damaged probes, and costly maintenance interruptions." },
  { title: "Airlines & Engineering", description: "A practical additional safeguard against inadvertent covered-pitot events." },
  { title: "Business Aviation", description: "Support compatible aircraft ground and maintenance operations." },
];
import { DemoRequestDialog, RequestDemoButton } from "./DemoRequestDialog";
import TechnicalResources from "./TechnicalResources";
import VideoGallery from "./VideoGallery";
import AutoHideHeader from "./AutoHideHeader";
export function PitotShieldsHome() {
  return <div className="blueprint-site min-h-screen bg-[#061d32] text-white">
    <AutoHideHeader />
    <main>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#071a2a] via-[#103b59] to-[#071a2a] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <svg className="absolute -right-12 top-2 w-[570px] max-w-none rotate-[-12deg] text-cyan-100 opacity-[0.07] lg:right-[12%]" viewBox="0 0 720 480" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M360 24 C373 45 380 86 381 140 L388 215 L640 312 L640 339 L390 291 L382 407 L458 438 L458 454 L360 443 L262 454 L262 438 L338 407 L330 291 L80 339 L80 312 L332 215 L339 140 C340 86 347 45 360 24Z" />
            <path d="M360 28 V442 M250 345 H472 M338 140 H382 M292 300 L430 300" strokeDasharray="8 9" />
            <circle cx="360" cy="252" r="195" strokeDasharray="9 13" opacity=".65" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-[#071a2a]/70 via-transparent to-[#071a2a]/20" />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-9 px-5 py-12 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-7 lg:px-10 lg:py-16 xl:gap-10">
          <div className="mx-auto w-full min-w-0 max-w-[620px] lg:mx-0">
            <h1 className="text-[clamp(2.15rem,4.2vw,3.7rem)] font-black leading-[1.1] tracking-tight">Stop Covered Pitot Events <span className="text-amber-300">(COPEs).</span></h1>
            <h2 className="mt-4 text-[clamp(1.3rem,2.25vw,1.85rem)] font-extrabold leading-tight tracking-tight text-red-400">PitotShield V2™ SmartCovers™</h2>
            <p className="mt-4 max-w-[55ch] text-base leading-7 text-slate-200 sm:mt-5 sm:text-lg sm:leading-8">Heat-activated aircraft pitot tube covers for turbine aircraft. Protect critical pitot probes and help avoid costly maintenance interruptions in production, maintenance, and operations.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3"><RequestDemoButton className="rounded-lg bg-amber-300 px-5 py-3.5 text-center text-sm font-bold sm:px-6 sm:py-4 sm:text-base text-slate-900 shadow-lg shadow-amber-400/15 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200" /><a className="rounded-lg border border-white/50 bg-white/10 px-5 py-3.5 text-center text-sm font-bold sm:px-6 sm:py-4 sm:text-base backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="#demo">Watch Auto-Release Demo</a></div>
            <p className="mt-6 max-w-[58ch] text-xs leading-5 text-slate-300">Always follow approved aircraft procedures and remove covers before operation. Auto-release is an additional safeguard, not a substitute for required removal checks.</p>
          </div>
          <div className="mx-auto w-full min-w-0 max-w-[660px]">
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)_minmax(0,0.4fr)] lg:items-stretch">
              <div className="order-2 grid grid-cols-2 gap-2.5 sm:gap-3 lg:order-1 lg:grid-cols-1 lg:grid-rows-2" aria-label="Business aircraft PitotShield installations">
                <img src="https://www.degroffaviation.com/wp-content/uploads/2024/02/dlgax-scaled.jpeg" alt="PitotShield V2™ SmartCovers™ installed on a business aircraft" loading="lazy" decoding="async" className="h-28 w-full rounded-xl border border-white/25 object-cover object-center shadow-lg sm:h-36 lg:h-full lg:max-h-[195px] lg:min-h-0" />
                <img src="https://www.degroffaviation.com/wp-content/uploads/2023/02/img_4987-scaled.jpg" alt="PitotShield V2™ SmartCovers™ installed on a Phenom business aircraft" loading="lazy" decoding="async" className="h-28 w-full rounded-xl border border-white/25 object-cover object-center shadow-lg sm:h-36 lg:h-full lg:max-h-[195px] lg:min-h-0" />
              </div>
              <figure className="order-1 mx-auto w-full max-w-[345px] min-w-0 lg:order-2 lg:max-w-none">
                <div className="overflow-hidden rounded-xl border border-white/30 bg-[#0c293f] shadow-[0_18px_45px_rgba(0,0,0,.24)]">
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/img_1438-scaled.jpg`}
                    alt="PitotShield V2™ SmartCovers™ installed on aircraft pitot probes with orange REMOVE BEFORE FLIGHT streamers"
                    width={1536}
                    height={2048}
                    fetchPriority="high"
                    className="mx-auto block h-auto max-h-[315px] w-full object-contain sm:max-h-[355px] lg:max-h-[390px]"
                  />
                </div>
                <figcaption className="mt-2 text-center text-xs leading-5 text-slate-300">PitotShield V2™ SmartCovers™ installed on aircraft pitot probes</figcaption>
              </figure>
              <div className="order-3 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1 lg:grid-rows-3" aria-label="Commercial and turboprop aircraft PitotShield installations">
                <img src="https://www.degroffaviation.com/wp-content/uploads/2024/02/77tbul-large-on-pc12-scaled.jpg" alt="PitotShield V2™ SmartCovers™ installed on Pilatus PC-12 aircraft" loading="lazy" decoding="async" className="h-28 w-full rounded-xl border border-white/25 object-cover object-center shadow-lg sm:h-36 lg:h-full lg:max-h-[195px] lg:min-h-0" />
                <img src="https://www.degroffaviation.com/wp-content/uploads/2023/02/737-avelo-3.jpeg" alt="PitotShield V2™ SmartCovers™ installed on a commercial jet aircraft" loading="lazy" decoding="async" className="h-28 w-full rounded-xl border border-white/25 object-cover object-center shadow-lg sm:h-36 lg:h-full lg:max-h-[195px] lg:min-h-0" />
                <img src="https://www.degroffaviation.com/wp-content/uploads/2026/12/avelo-maintenance-photo-clean.png" alt="Edited illustrative photograph of a ground crew member working beside an Avelo aircraft from blue stairs" width={1024} height={1536} loading="lazy" decoding="async" className="h-28 w-full rounded-xl border border-white/25 object-cover object-[center_65%] shadow-lg sm:h-36 lg:h-full lg:max-h-[125px] lg:min-h-0" />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3" aria-label="Red PitotShield V2 SmartCovers product photography">
              <figure className="min-w-0 overflow-hidden rounded-xl border border-white/25 bg-white">
                <img src="https://www.degroffaviation.com/wp-content/uploads/2026/12/pitotshield-red-covers.jpg.webp" alt="Three red PitotShield V2™ SmartCovers™ with original orange and red remove-before-flight streamers" width={1525} height={1031} loading="lazy" decoding="async" className="block aspect-[3/2] w-full object-contain" />
                <figcaption className="bg-[#0c293f] px-3 py-2 text-center text-xs font-semibold text-white">Red PitotShield V2™ SmartCovers™</figcaption>
              </figure>
              <figure className="min-w-0 overflow-hidden rounded-xl border border-white/25 bg-white">
                <img src="https://www.degroffaviation.com/wp-content/uploads/2026/12/pitotshield-red-kit.webp" alt="Original product photo showing red PitotShield V2™ SmartCovers™, remove-before-flight streamers, equipment and instruction manual" width={1448} height={1086} loading="lazy" decoding="async" className="block aspect-[3/2] w-full object-contain" />
                <figcaption className="bg-[#0c293f] px-3 py-2 text-center text-xs font-semibold text-white">Covers, Streamers &amp; Equipment</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="how" className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-10 lg:py-20">
        <h2 className="text-lg font-black uppercase tracking-[.12em] text-sky-800 sm:text-xl">How heat-activated pitot covers work</h2>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">PitotShield V2™ SmartCovers™ are designed to disengage approximately 2–5 minutes after pitot heat activation under specified operating conditions.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{[
          ["01", "Thermally activated", "Designed for a controlled self-release when compatible pitot heat is applied."],
          ["02", "Protect critical probes", "Help stop burning pitot tube covers and avoid unnecessary probe damage."],
          ["03", "Real-world aviation design", "Designed by Pilots for Pilots. Developed for production, maintenance, and operations."]
        ].map(([n,t,d])=><article key={n} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"><span className="font-bold text-sky-800">{n}</span><h3 className="mt-3 text-xl font-bold">{t}</h3><p className="mt-3 text-slate-600">{d}</p></article>)}</div>
      </section>
      <section id="applications" className="relative overflow-hidden bg-[#0c293f] py-14 text-white sm:py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-10"><p className="text-lg font-black uppercase tracking-[.12em] text-amber-300 sm:text-xl">Production • Maintenance • Operations</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Pitot protection for airlines, MROs, and aircraft OEMs</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{applications.map(x=><article key={x.title} className="rounded-2xl border border-white/20 bg-white/[0.07] p-7 shadow-sm backdrop-blur-sm transition-colors hover:bg-white/[0.12]"><h3 className="text-xl font-bold">{x.title}</h3><p className="mt-3 text-slate-200">{x.description}</p></article>)}</div></div></section>
      <section id="roi" className="bg-gradient-to-b from-slate-50 to-white py-14 sm:py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-10"><p className="text-lg font-black uppercase tracking-[.12em] text-sky-800 sm:text-xl">Illustrative cost analysis</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">What could a COPE cost your operation?</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{[["$150K–$540K", "Illustrative annual loss range"],["1,400%", "Illustrative ROI"],["30 days", "Illustrative payback"]].map(([n,t])=><div key={n} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm"><strong className="block text-4xl text-sky-900 sm:text-5xl">{n}</strong><span className="mt-3 block text-slate-600">{t}</span></div>)}</div><p className="mt-6 max-w-4xl text-sm text-slate-600">Figures from a DeGroff-provided example model, not independently verified. Actual savings depend on incident frequency, operating conditions, cost inputs, and deployment. Validate the assumptions before publication.</p><div className="mt-8 max-w-xl"><a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/docs/roi-model-psv2-maintenance-production.pdf`} target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-sky-400"><h3 className="text-xl font-bold">ROI Model — Maintenance &amp; Production ↗</h3><p className="mt-2 text-slate-600">View the eight-page ROI model, including cost assumptions, incident economics, annual savings, sensitivity analysis, and payback estimates.</p><span className="mt-4 inline-block text-sm font-semibold text-sky-800">View or download PDF</span></a><p className="mt-2 text-xs text-slate-600">Web-accessible text-reformatted version of the supplied ROI model.</p></div></div></section>
      <section aria-labelledby="fit-guide-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10"><div className="rounded-2xl border border-white/20 bg-[#0c293f] p-7 text-white sm:p-9"><h2 id="fit-guide-heading" className="text-2xl font-black sm:text-3xl">Choosing aircraft pitot tube covers</h2><p className="mt-4 max-w-3xl leading-7 text-slate-200">Learn how covered pitot events occur, what heat-activated release does, and how to evaluate cover compatibility using your aircraft model and pitot probe part number.</p><a className="mt-5 inline-block rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-900" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/aircraft-pitot-cover-guide/`}>Read the aircraft pitot cover evaluation guide</a></div></section><section id="resources" className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-10 lg:py-20"><TechnicalResources /></section><section id="demo" className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-10 lg:py-20"><VideoGallery /></section>
      <section id="contact" className="bg-[#081d30] py-14 text-white sm:py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-10"><h2 className="text-3xl font-black sm:text-4xl">Request a demonstration or quote</h2><p className="mt-5 max-w-3xl text-lg text-slate-200">Discuss aircraft compatibility, technical evaluations, and purchasing options with DeGroff Aviation Technologies™.</p><RequestDemoButton className="mt-6 inline-flex rounded-lg bg-amber-300 px-6 py-3.5 text-center text-sm font-bold text-slate-900 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 sm:text-base" /></div></section>
    </main><DemoRequestDialog /><footer className="bg-[#061625] px-5 py-7 text-center text-sm text-slate-300"><img src="https://www.degroffaviation.com/wp-content/uploads/2020/03/footer-logo.png" alt="AsBAA, Made in the USA with pride, and member of NBAA" width={397} height={102} loading="lazy" decoding="async" className="mx-auto mb-5 h-auto w-full max-w-[397px] object-contain" /><p className="mx-auto max-w-6xl text-center leading-relaxed">Copyright © 2026 DeGroff Aviation Technologies™. All rights reserved.</p><div className="mt-4 flex flex-wrap items-center justify-center" style={{ gap: "24px" }}><a href="https://www.linkedin.com/company/degroff-aviation-technology/" target="_blank" rel="noopener noreferrer" aria-label="Follow DeGroff Aviation Technologies™ on LinkedIn (opens in a new tab)" className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"><span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded bg-[#0a66c2] text-base font-bold leading-none text-white">in</span>Follow us on LinkedIn ↗</a><a href="https://www.facebook.com/profile.php?id=61583542143823" target="_blank" rel="noopener noreferrer" aria-label="Follow DeGroff Aviation Technologies™ on Facebook (opens in a new tab)" className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"><span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded bg-[#1877f2] text-base font-bold leading-none text-white">f</span>Follow us on Facebook ↗</a></div><p className="mt-2"><a href="/privacy/" className="text-xs text-slate-300 underline underline-offset-2 hover:text-white">Privacy &amp; website analytics</a></p></footer>
  </div>;
}
