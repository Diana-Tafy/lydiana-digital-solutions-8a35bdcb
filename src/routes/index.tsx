import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { siteConfig, whatsappHref } from "../lib/site-config";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lydia Digital Solutions — Website Design in Pretoria for Small Businesses" },
      { name: "description", content: "Professional, affordable website design for small businesses in Pretoria and Gauteng. One-page sites, multi-page sites, redesigns and maintenance. Request a free consultation." },
      { property: "og:title", content: "Lydia Digital Solutions — Pretoria Website Design" },
      { property: "og:description", content: "Professional, affordable websites for small businesses in Pretoria and Gauteng." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const nav = [
  ["Services", "services"], ["Work", "work"], ["Process", "process"], ["About", "about"],
  ["Pricing", "pricing"], ["FAQ", "faq"],
] as const;

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal">{children}</p>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Lydia Digital Solutions, home">
          <span className="flex size-9 items-center justify-center rounded-lg bg-navy font-display text-lg text-navy-foreground">L<span className="text-teal">.</span></span>
          <span className="font-display text-lg leading-none">Lydia <span className="text-muted-foreground">Digital Solutions</span></span>
        </a>
        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Main">
          {nav.map(([l, id]) => <a key={id} href={`#${id}`} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a>)}
          <a href="#contact" className="rounded-full bg-navy px-4 py-2 font-medium text-navy-foreground transition hover:bg-navy/90">Get in touch</a>
        </nav>
        <button className="rounded-md p-2 md:hidden" aria-expanded={open} aria-controls="mnav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-foreground" /><span className="mt-1.5 block h-0.5 w-6 bg-foreground" /><span className="mt-1.5 block h-0.5 w-4 bg-foreground" />
        </button>
      </div>
      {open && (
        <nav id="mnav" className="border-t border-border bg-background px-5 pb-5 md:hidden" aria-label="Mobile">
          {[...nav, ["Contact", "contact"] as const].map(([l, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3 text-base">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

function BrowserFrame({ children, url }: { children: ReactNode; url: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--navy)_45%,transparent)]">
      <div className="flex items-center gap-1.5 border-b border-border bg-sand px-3 py-2">
        <span className="size-2 rounded-full bg-border" /><span className="size-2 rounded-full bg-border" /><span className="size-2 rounded-full bg-border" />
        <span className="ml-2 truncate rounded bg-card px-2 py-0.5 text-[10px] text-muted-foreground">{url}</span>
      </div>
      {children}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-teal-soft blur-3xl opacity-70" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pt-24">
        <div className="animate-rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-teal" /> Website design · Pretoria & Gauteng
          </p>
          <h1 className="text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
            Your business deserves a website that <em className="text-teal">works as hard</em> as you do.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Professional, affordable websites for small businesses — clear, credible and easy for your customers to use on any device.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="rounded-full bg-navy px-6 py-3.5 text-center font-medium text-navy-foreground transition hover:-translate-y-0.5 hover:bg-navy/90">Request a free consultation</a>
            <a href="#work" className="rounded-full border border-foreground/20 px-6 py-3.5 text-center font-medium transition hover:border-foreground/50">View our work →</a>
          </div>
        </div>
        <div className="relative animate-rise [animation-delay:150ms]">
          <BrowserFrame url="yourbusiness.co.za">
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between"><div className="h-2.5 w-20 rounded bg-navy" /><div className="flex gap-2"><div className="h-2 w-8 rounded bg-border" /><div className="h-2 w-8 rounded bg-border" /><div className="h-2 w-10 rounded bg-teal" /></div></div>
              <div className="rounded-lg bg-navy p-6"><div className="h-3 w-3/4 rounded bg-navy-foreground/90" /><div className="mt-2 h-3 w-1/2 rounded bg-navy-foreground/60" /><div className="mt-5 h-6 w-24 rounded-full bg-teal" /></div>
              <div className="grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className="rounded-lg border border-border p-3"><div className="size-5 rounded bg-teal-soft" /><div className="mt-3 h-2 w-full rounded bg-border" /><div className="mt-1.5 h-2 w-2/3 rounded bg-border" /></div>)}</div>
            </div>
          </BrowserFrame>
          <div className="absolute -bottom-6 -left-4 w-40 rounded-2xl border border-border bg-card p-3 shadow-lg sm:-left-8">
            <div className="h-2 w-12 rounded bg-navy" /><div className="mt-2 h-14 rounded-lg bg-teal-soft" /><div className="mt-2 h-2 w-3/4 rounded bg-border" />
            <p className="mt-2 text-[10px] font-medium text-muted-foreground">Mobile-first layouts</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  { t: "Starter one-page website", d: "A single, well-structured page for businesses getting online.", items: ["Sections for services, about and contact", "Mobile-friendly layout", "Contact form or WhatsApp link", "Basic on-page SEO setup"] },
  { t: "Small-business multi-page website", d: "Room to explain more: separate pages for what you offer.", items: ["Typically home, services, about, contact", "Consistent design across pages", "Clear calls to action", "Basic on-page SEO setup"] },
  { t: "Website refresh / redesign", d: "A modern update for a site that feels dated or hard to use.", items: ["Review of your current site", "Updated look and structure", "Content reorganised for clarity", "Improved mobile experience"] },
  { t: "Basic maintenance", d: "Ongoing help with small changes after your site is live.", items: ["Text and image updates", "Adding small sections", "Periodic checks that pages display correctly", "Scope agreed upfront"] },
];

function Services() {
  return (
    <section id="services" className="border-t border-border bg-card py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>Services</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-medium sm:text-4xl">Websites sized for small businesses.</h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.t} className="group rounded-2xl border border-border bg-background p-7 transition hover:-translate-y-1 hover:border-teal/50">
              <span className="font-display text-sm text-teal">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-medium">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {s.items.map((it) => <li key={it} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" />{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const demos = [
  { name: "Sparkle & Shine Cleaning", kind: "Cleaning service · Pretoria", url: "sparkle-demo.co.za", c: "bg-(--demo-clean)", s: "bg-(--demo-clean-soft)", d: "A trustworthy, bright one-pager focused on service areas, a clear list of cleaning packages and a quick-quote call to action." },
  { name: "Maison Belle Hair & Beauty", kind: "Hair & beauty salon", url: "maisonbelle-demo.co.za", c: "bg-(--demo-salon)", s: "bg-(--demo-salon-soft)", d: "An elegant salon concept with a treatment menu, gallery layout and booking-request button designed for mobile visitors." },
  { name: "Jacaranda Rest Guesthouse", kind: "Guesthouse", url: "jacaranda-demo.co.za", c: "bg-(--demo-guest)", s: "bg-(--demo-guest-soft)", d: "A calm, inviting multi-page concept showing rooms, amenities, location info and an enquiry form for direct bookings." },
];

function DemoThumb({ c, s, i }: { c: string; s: string; i: number }) {
  return (
    <div className={`aspect-[4/3] p-4 ${s}`}>
      <div className="flex items-center justify-between"><div className={`h-2 w-14 rounded ${c}`} /><div className="flex gap-1.5"><div className="h-1.5 w-6 rounded bg-foreground/15" /><div className="h-1.5 w-6 rounded bg-foreground/15" /></div></div>
      {i === 1 ? (
        <div className="mt-4 grid grid-cols-2 gap-3"><div><div className="h-3 w-full rounded bg-foreground/70" /><div className="mt-1.5 h-3 w-2/3 rounded bg-foreground/70" /><div className="mt-3 h-1.5 w-full rounded bg-foreground/15" /><div className={`mt-4 h-5 w-16 rounded-full ${c}`} /></div><div className={`rounded-t-full ${c} opacity-80`} /></div>
      ) : (
        <div className={`mt-4 rounded-lg ${c} p-4`}><div className="h-3 w-2/3 rounded bg-card/90" /><div className="mt-1.5 h-3 w-1/2 rounded bg-card/70" /><div className="mt-3 h-4 w-14 rounded-full bg-card" /></div>
      )}
      <div className="mt-3 grid grid-cols-3 gap-2">{[0, 1, 2].map((k) => <div key={k} className="rounded-md bg-card p-2"><div className={`h-6 rounded ${i === 2 ? c : "bg-foreground/10"} ${i === 2 ? "opacity-60" : ""}`} /><div className="mt-1.5 h-1 w-full rounded bg-foreground/15" /></div>)}</div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div><Eyebrow>Portfolio</Eyebrow><h2 className="max-w-xl text-3xl font-medium sm:text-4xl">Demo concepts that show the approach.</h2></div>
          <p className="max-w-sm rounded-xl border border-teal/30 bg-teal-soft px-4 py-3 text-sm text-accent-foreground">
            <strong>Please note:</strong> these are sample concepts created to demonstrate design capability. They are not real clients or actual businesses.
          </p>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {demos.map((p, i) => (
            <article key={p.name} className="group">
              <div className="relative transition duration-500 group-hover:-translate-y-1.5">
                <BrowserFrame url={p.url}><DemoThumb c={p.c} s={p.s} i={i} /></BrowserFrame>
                <span className="absolute right-3 top-11 rounded-full bg-navy px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-foreground">Demo concept</span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.kind} · Fictional</p>
              <h3 className="mt-1.5 text-xl font-medium">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Discovery", "We talk about your business, customers and goals, and what the website needs to do."],
  ["Design concept", "You receive a design direction showing layout, colours and how key pages will look."],
  ["Client feedback", "You review the concept and share changes. We refine it together until it feels right."],
  ["Build & launch", "The site is built, checked on phones and computers, and launched on your domain."],
];

function Process() {
  return (
    <section id="process" className="bg-navy py-24 text-navy-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>Process</Eyebrow>
        <h2 className="max-w-xl text-3xl font-medium sm:text-4xl">A simple, collaborative way of working.</h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-navy-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-navy p-7">
              <span className="font-display text-4xl text-teal">{i + 1}</span>
              <h3 className="mt-5 text-lg font-medium">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/70">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div className="relative mx-auto aspect-square w-full max-w-sm rounded-3xl bg-sand p-8">
          <div className="grid h-full place-items-center rounded-2xl border border-border bg-card">
            <div className="text-center"><span className="font-display text-8xl text-navy">L<span className="text-teal">.</span></span><p className="mt-2 text-sm text-muted-foreground">Lydia, founder</p></div>
          </div>
        </div>
        <div>
          <Eyebrow>About</Eyebrow>
          <h2 className="text-3xl font-medium sm:text-4xl">Hi, I'm Lydia.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Lydia Digital Solutions helps small businesses establish a clear, credible online presence. Many local businesses rely on word of mouth and social media — a well-made website gives customers one trustworthy place to learn what you do and how to reach you.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">I work directly with you, keep things in plain language, and focus on websites that are easy to navigate, look good on phones, and make it simple for people to get in touch.</p>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="border-y border-border bg-card py-24">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="text-3xl font-medium sm:text-4xl">Every project is quoted individually.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">Cost depends on scope — mainly the number of pages and the features you need. After a short conversation you'll receive a clear quote with no obligation.</p>
        <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
          {[["Pages", "How many pages and sections the site needs."], ["Features", "Forms, galleries, booking links, maps and similar extras."], ["Content", "Whether text and photos are ready or need help preparing."]].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-border bg-background p-5"><h3 className="font-sans font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
        <a href="#contact" className="mt-10 inline-block rounded-full bg-navy px-7 py-3.5 font-medium text-navy-foreground transition hover:bg-navy/90">Request a quote</a>
      </div>
    </section>
  );
}

const faqs = [
  ["Do I need my own domain and hosting?", "Yes, a website needs a domain name (like yourbusiness.co.za) and hosting. If you don't have these yet, I can explain the options and help you set them up. Domain and hosting costs are separate and paid to the provider."],
  ["Will my website work on mobile phones?", "Yes. Every site is designed mobile-first and checked on common phone, tablet and desktop screen sizes."],
  ["Do I need to provide content and photos?", "It helps if you can supply your business information, logo and photos. If some content isn't ready, we can discuss options such as suitable stock images or help structuring your text."],
  ["Can I make updates after launch?", "Yes. Small changes can be handled through a maintenance arrangement, or we can discuss what you'd like to edit yourself."],
  ["How long does a website take?", "It depends on the size of the site, how quickly content is ready and how many feedback rounds are needed. You'll get an estimated timeline once the scope is clear."],
];

function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr]">
        <div><Eyebrow>FAQ</Eyebrow><h2 className="text-3xl font-medium sm:text-4xl">Common questions.</h2></div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {q}<span className="grid size-7 shrink-0 place-items-center rounded-full border border-border text-teal transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 pr-10 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const hasWa = siteConfig.whatsappNumber.trim().length > 0;
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const contact = String(f.get("contact") ?? "").trim();
    const msg = String(f.get("message") ?? "").trim();
    if (!name || !contact || !msg) { setErr("Please fill in your name, email or phone, and a message."); return; }
    setErr(""); setSent(true);
  };
  const field = "mt-1.5 w-full rounded-lg border border-input bg-card px-4 py-3 outline-hidden transition focus:border-teal focus:ring-3 focus:ring-teal/20";
  return (
    <section id="contact" className="bg-sand py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="text-3xl font-medium sm:text-4xl">Let's talk about your website.</h2>
          <p className="mt-5 text-lg text-muted-foreground">Request a free consultation and tell me a little about your business.</p>
          <div className="mt-8 space-y-4">
            {hasWa ? (
              <a href={whatsappHref(siteConfig.whatsappNumber)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-navy p-5 text-navy-foreground transition hover:bg-navy/90">
                <span><span className="block font-medium">Chat on WhatsApp</span><span className="text-sm opacity-70">Quick questions welcome</span></span><span aria-hidden>→</span>
              </a>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-teal/50 bg-card p-5" role="note">
                <p className="font-medium">WhatsApp — Add your WhatsApp number</p>
                <p className="mt-1 text-sm text-muted-foreground">[Add WhatsApp number] — placeholder. Set <code className="rounded bg-muted px-1">whatsappNumber</code> in <code className="rounded bg-muted px-1">src/lib/site-config.ts</code> to activate this button.</p>
                <button type="button" disabled className="mt-3 cursor-not-allowed rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">Chat on WhatsApp (not yet set up)</button>
              </div>
            )}
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">Email {siteConfig.emailIsPlaceholder && <span className="ml-1 rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase">Placeholder</span>}</p>
              <p className="mt-1 font-medium">{siteConfig.email}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <p className="mb-6 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground"><strong>Demo form:</strong> messages are not sent yet. An email or backend integration needs to be connected first.</p>
          {sent ? (
            <div role="status" className="py-10 text-center">
              <p className="font-display text-2xl">Form preview complete</p>
              <p className="mt-3 text-muted-foreground">This is a front-end demo — your message was <strong>not sent</strong>. Once email delivery is connected, enquiries will arrive here.</p>
              <button onClick={() => setSent(false)} className="mt-6 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium">Back to form</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <label className="block text-sm font-medium">Name<input name="name" maxLength={100} className={field} /></label>
              <label className="block text-sm font-medium">Business name <span className="font-normal text-muted-foreground">(optional)</span><input name="business" maxLength={120} className={field} /></label>
              <label className="block text-sm font-medium">Email or phone<input name="contact" maxLength={160} className={field} /></label>
              <label className="block text-sm font-medium">Message<textarea name="message" rows={4} maxLength={1000} className={field} /></label>
              {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
              <button type="submit" className="w-full rounded-full bg-navy py-3.5 font-medium text-navy-foreground transition hover:bg-navy/90">Request a free consultation</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy py-10 text-sm text-navy-foreground/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p><span className="font-display text-base text-navy-foreground">Lydia Digital Solutions</span> · {siteConfig.location}</p>
        <p>© 2026 Lydia Digital Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main><Hero /><Services /><Work /><Process /><About /><Pricing /><FAQ /><Contact /></main>
      <Footer />
    </div>
  );
}
