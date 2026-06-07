import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/haram-hero.jpg";
import { UmrahQuiz } from "@/components/UmrahQuiz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noor Ul-Umrah — Bespoke Luxury Umrah Concierge from the UK" },
      { name: "description", content: "ATOL-protected, Ministry-approved Umrah packages curated for UK families and individuals." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <div className="md:flex md:min-h-screen">
        {/* LEFT PANEL */}
        <aside className="relative md:w-1/2 md:sticky md:top-0 md:h-screen overflow-hidden">
          <img
            src={heroImg}
            alt="The Holy Kaaba at the Masjid al-Haram in Makkah"
            width={1080}
            height={1920}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[rgba(20,18,15,0.55)]" />
          <div className="relative z-10 flex h-full min-h-[70vh] md:min-h-screen flex-col justify-between p-8 md:p-14 text-white">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-[color:var(--gold)]" />
              <span className="text-[11px] tracking-[0.3em] uppercase text-[color:var(--gold-soft)]">Noor Ul-Umrah</span>
            </div>

            <div className="max-w-xl">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
                Your Blessed Journey, <em className="text-[color:var(--gold-soft)] not-italic font-light italic">Curated</em>.
              </h1>
              <p className="mt-6 max-w-md text-base md:text-lg text-white/75 leading-relaxed font-light">
                Experience the ultimate spiritual milestone with bespoke, ATOL-protected Umrah packages from the UK. Luxury, tailored for families and individuals.
              </p>
              <div className="mt-8 flex items-center gap-6 text-[11px] tracking-[0.22em] uppercase text-white/60">
                <span>ATOL Protected</span>
                <span className="h-3 w-px bg-white/30" />
                <span>Ministry Approved</span>
                <span className="h-3 w-px bg-white/30" />
                <span>Private Concierge</span>
              </div>
            </div>

            <div className="text-[11px] tracking-[0.25em] uppercase text-white/50">
              Est. London · Serving the Ummah
            </div>
          </div>
        </aside>

        {/* RIGHT PANEL */}
        <section className="md:w-1/2 bg-background">
          <div className="px-6 sm:px-10 md:px-14 py-12 md:py-16">
            <UmrahQuiz />
          </div>
          <AuthorityFooter />
        </section>
      </div>
    </main>
  );
}

function AuthorityFooter() {
  const cols = [
    { title: "ATOL Protected", sub: "100% Financial Protection on all Bookings" },
    { title: "Ministry Approved", sub: "All partners fully licensed by the Saudi Hajj & Umrah Ministry" },
    { title: "Family Specialists", sub: "Tailored itineraries and quad room options for your loved ones" },
  ];
  return (
    <footer className="border-t border-border bg-background px-6 sm:px-10 md:px-14 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {cols.map((c) => (
          <div key={c.title}>
            <div className="h-8 w-8 mb-4 border border-[color:var(--gold)] rounded-[4px] flex items-center justify-center text-[color:var(--gold)] text-xs font-serif">✦</div>
            <div className="font-serif text-lg text-foreground">{c.title}</div>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{c.sub}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 pt-6 border-t border-border text-[11px] leading-relaxed text-muted-foreground/80">
        © 2026 Noor Ul-Umrah. All rights reserved. Noor Ul-Umrah is a proprietary digital concierge asset owned and operated by Option Select Media. Itineraries are fulfilled exclusively by ATOL-protected, Ministry-approved UK travel operators.
      </p>
    </footer>
  );
}
