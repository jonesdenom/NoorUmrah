import { useState } from "react";
import hotel5 from "@/assets/hotel-5star.jpg";
import hotel4 from "@/assets/hotel-4star.jpg";
import hotel3 from "@/assets/hotel-3star.jpg";

type QuizData = {
  departure?: string;
  accommodation?: string;
  party?: string;
  fullName?: string;
  mobile?: string;
  email?: string;
  notes?: string;
};

const UK_PHONE = /^(\+44\s?7\d{3}|\(?07\d{3}\)?)\s?\d{3}\s?\d{3}$/;

export function UmrahQuiz() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuizData>({});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);

  const choose = (key: keyof QuizData, value: string, next: number) => {
    setData((d) => ({ ...d, [key]: value }));
    setTimeout(() => setStep(next), 180);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: QuizData = {
      ...data,
      fullName: String(fd.get("fullName") || "").trim(),
      mobile: String(fd.get("mobile") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      notes: String(fd.get("notes") || "").trim(),
    };
    const errs: Record<string, string> = {};
    if (!payload.fullName || payload.fullName.length < 2) errs.fullName = "Please enter your full name.";
    if (!payload.mobile || !UK_PHONE.test(payload.mobile)) errs.mobile = "Enter a valid UK mobile (e.g. +44 7123 456789).";
    if (!payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) errs.email = "Enter a valid email address.";
    if (!consent) errs.consent = "Please confirm to continue.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Aggregated JSON payload ready for outbound webhook
    const webhookPayload = {
      source: "noor-ul-umrah",
      submittedAt: new Date().toISOString(),
      ...payload,
    };
    // eslint-disable-next-line no-console
    console.log("[Noor Ul-Umrah lead]", webhookPayload);
    setSubmitted(true);
  };

  if (submitted) return <SuccessScreen />;

  return (
    <div className="bg-card border border-border shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <ProgressBar step={step} />
      <div className="p-8 md:p-10">
        {step === 1 && (
          <StepShell title="Step 1 of 4" heading="Your Blissful Departure" sub="Select an approximate window — we'll tailor flights, visas, and Ihram logistics around it.">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {["December Holidays", "Ramadan 2027", "October Half-Term", "Spring 2027"].map((opt) => (
                <ChoiceCard key={opt} label={opt} selected={data.departure === opt} onClick={() => choose("departure", opt, 2)} />
              ))}
            </div>
          </StepShell>
        )}

        {step === 2 && (
          <StepShell title="Step 2 of 4" heading="Accommodation Style" sub="Proximity to the Haram dictates the rhythm of your journey.">
            <div className="flex flex-col gap-3">
              <RichCard image={hotel5} title="5★ Luxury · Front-Row Views" sub="Closest proximity, ultimate convenience." selected={data.accommodation === "5-star"} onClick={() => choose("accommodation", "5-star", 3)} />
              <RichCard image={hotel4} title="4★ Comfort · Moderate Walk" sub="Ideal balance of proximity and value." selected={data.accommodation === "4-star"} onClick={() => choose("accommodation", "4-star", 3)} />
              <RichCard image={hotel3} title="3★ Economy · Shuttle Services" sub="Budget-friendly, optimised travel." selected={data.accommodation === "3-star"} onClick={() => choose("accommodation", "3-star", 3)} />
            </div>
          </StepShell>
        )}

        {step === 3 && (
          <StepShell title="Step 3 of 4" heading="Confirm Your Party Size" sub="We arrange family-friendly quad rooms, mahram-aware seating, and group transfers.">
            <div className="flex flex-col gap-3">
              {[
                { v: "solo", l: "Just Me", s: "Solo pilgrim" },
                { v: "couple", l: "Couple", s: "2 people travelling together" },
                { v: "family", l: "Family / Group", s: "3+ people, quad rooms available" },
              ].map((o) => (
                <ChoiceCard key={o.v} label={o.l} sub={o.s} large selected={data.party === o.v} onClick={() => choose("party", o.v, 4)} />
              ))}
            </div>
          </StepShell>
        )}

        {step === 4 && (
          <StepShell title="Step 4 of 4" heading="Receive Your Tailored Quote" sub="A senior concierge will personally route your enquiry within one working day.">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Field label="Full Name (as per Passport)" name="fullName" error={errors.fullName} placeholder="e.g. Aisha Rahman" />
              <Field label="Mobile Number" name="mobile" type="tel" error={errors.mobile} placeholder="+44 7123 456789" />
              <Field label="Email Address" name="email" type="email" error={errors.email} placeholder="you@example.com" />
              <Field label="Special Requirements (Optional)" name="notes" placeholder="Dietary, accessibility, ziyarat preferences…" textarea />

              <label className="flex items-start gap-3 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[color:var(--gold)]"
                />
                <span>
                  By submitting, I confirm I am seeking a serious, obligation-free quotation.
                </span>
              </label>
              {errors.consent && <p className="text-xs text-destructive -mt-3">{errors.consent}</p>}

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[color:var(--gold)] text-white font-medium tracking-wide px-6 py-4 text-sm uppercase rounded-[4px] transition hover:brightness-95"
              >
                Get Your Custom Itinerary &amp; Quote &nbsp;➔
              </button>
            </form>
          </StepShell>
        )}
      </div>
    </div>
  );
}

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="border-b border-border px-8 md:px-10 py-4 flex items-center justify-between">
      <span className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Step {step} of 4</span>
      <div className="flex-1 mx-6 h-[2px] bg-border overflow-hidden">
        <div className="h-full bg-[color:var(--gold)] transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }} />
      </div>
      <span className="text-[11px] tracking-[0.2em] uppercase text-[color:var(--gold)] font-medium">{Math.round((step / 4) * 100)}%</span>
    </div>
  );
}

function StepShell({ title, heading, sub, children }: { title: string; heading: string; sub: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] tracking-[0.25em] uppercase text-[color:var(--gold)] font-medium mb-3">{title}</p>
      <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-tight mb-3">{heading}</h2>
      <p className="text-sm text-muted-foreground mb-8 max-w-md">{sub}</p>
      {children}
    </div>
  );
}

function ChoiceCard({ label, sub, selected, onClick, large }: { label: string; sub?: string; selected?: boolean; onClick: () => void; large?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left ${large ? "p-6" : "p-5"} border rounded-[4px] bg-card transition-all ${selected ? "border-[color:var(--gold)] shadow-[0_0_0_1px_var(--gold)]" : "border-border hover:border-[color:var(--gold)]"}`}
    >
      <div className="font-serif text-xl text-foreground">{label}</div>
      {sub && <div className="text-sm text-muted-foreground mt-1">{sub}</div>}
    </button>
  );
}

function RichCard({ image, title, sub, selected, onClick }: { image: string; title: string; sub: string; selected?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex items-stretch gap-0 text-left border rounded-[4px] overflow-hidden bg-card transition-all ${selected ? "border-[color:var(--gold)] shadow-[0_0_0_1px_var(--gold)]" : "border-border hover:border-[color:var(--gold)]"}`}
    >
      <div className="w-32 sm:w-40 shrink-0 overflow-hidden">
        <img src={image} alt="" loading="lazy" width={800} height={512} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5 flex-1">
        <div className="font-serif text-lg md:text-xl text-foreground leading-snug">{title}</div>
        <div className="text-sm text-muted-foreground mt-1">{sub}</div>
      </div>
    </button>
  );
}

function Field({ label, name, type = "text", placeholder, error, textarea }: { label: string; name: string; type?: string; placeholder?: string; error?: string; textarea?: boolean }) {
  const cls = `w-full bg-transparent border-b border-border focus:border-[color:var(--gold)] outline-none py-3 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors`;
  return (
    <div>
      <label className="block text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-1">{label}</label>
      {textarea ? (
        <textarea name={name} rows={3} placeholder={placeholder} className={cls + " resize-none"} />
      ) : (
        <input name={name} type={type} placeholder={placeholder} className={cls} />
      )}
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}

function SuccessScreen() {
  return (
    <div className="bg-card border border-border p-10 md:p-14 text-center">
      <div className="mx-auto mb-6 h-14 w-14 rounded-full border border-[color:var(--gold)] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-[color:var(--gold)]" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 12l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="text-[11px] tracking-[0.25em] uppercase text-[color:var(--gold)] font-medium mb-3">Verification Successful</p>
      <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-tight mb-4">Your concierge is preparing your routing.</h2>
      <p className="text-sm text-muted-foreground max-w-md mx-auto">
        Our luxury desk has registered your profile. An automated digital concierge validation check is processing. Please keep your mobile close by for your routing call.
      </p>
    </div>
  );
}
