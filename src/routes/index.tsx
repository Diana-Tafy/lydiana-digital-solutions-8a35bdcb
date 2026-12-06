import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { siteConfig, services as serviceOptions, validateEnquiry, buildMailto, type Enquiry } from "../lib/site-config";
import cleanImg from "../assets/demo-clean.webp";
import salonImg from "../assets/demo-salon.webp";
import guestImg from "../assets/demo-guest.webp";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lydiana Digital Solutions — Website Design in Pretoria for Small Businesses" },
      { name: "description", content: "Professional, affordable website design for small businesses in Pretoria and Gauteng. One-page sites, multi-page sites, redesigns and maintenance. Request a free consultation." },
      { property: "og:title", content: "Lydiana Digital Solutions — Pretoria Website Design" },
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
        <a href="#top" className="flex items-center gap-2.5" aria-label="Lydiana Digital Solutions, home">
          <span className="flex size-9 items-center justify-center rounded-lg bg-navy font-display text-lg text-navy-foreground">L<span className="text-teal">.</span></span>
          <span className="font-display text-lg leading-none">Lydiana <span className="text-muted-foreground">Digital Solutions</span></span>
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
  { name: "Sparkle & Shine Cleaning", kind: "Cleaning service · Pretoria", url: "sparkle-demo.co.za", img: cleanImg, c: "bg-(--demo-clean)", t: "text-(--demo-clean)", s: "bg-(--demo-clean-soft)", headline: "Spotless homes & offices across Pretoria", cta: "Get a quick quote", nav: ["Services", "Areas", "Quote"], items: ["Home cleaning", "Office cleaning", "Deep cleans"], d: "A bright, trustworthy one-page concept with service packages, service areas and a quick-quote call to action." },
  { name: "Maison Belle Hair & Beauty", kind: "Hair & beauty salon", url: "maisonbelle-demo.co.za", img: salonImg, c: "bg-(--demo-salon)", t: "text-(--demo-salon)", s: "bg-(--demo-salon-soft)", headline: "Hair, nails & beauty in a calm studio", cta: "Request a booking", nav: ["Treatments", "Gallery", "Book"], items: ["Cut & colour", "Nails", "Brows & lashes"], d: "An elegant salon concept with a treatment menu, gallery layout and a booking-request button designed for phones." },
  { name: "Jacaranda Rest Guesthouse", kind: "Guesthouse", url: "jacaranda-demo.co.za", img: guestImg, c: "bg-(--demo-guest)", t: "text-(--demo-guest)", s: "bg-(--demo-guest-soft)", headline: "A peaceful stay under the jacarandas", cta: "Check availability", nav: ["Rooms", "Amenities", "Enquire"], items: ["Garden rooms", "Breakfast", "Secure parking"], d: "A calm multi-page concept showing rooms, amenities, location information and a direct enquiry form." },
];

type Demo = (typeof demos)[number];

function DemoThumb({ p }: { p: Demo }) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden ${p.s}`}>
      <div className="flex items-center justify-between bg-card px-3 py-2">
        <span className={`font-display text-[10px] font-semibold ${p.t}`}>{p.name}</span>
        <span className="flex items-center gap-2 text-[7px] text-muted-foreground">{p.nav.map((n) => <span key={n}>{n}</span>)}</span>
      </div>
      <div className="relative h-[52%]">
        <img src={p.img} alt="" loading="lazy" width={720} height={540} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-navy/80 to-navy/0" />
        <div className="relative flex h-full max-w-[62%] flex-col justify-center px-3">
          <p className="font-display text-[11px] leading-tight text-navy-foreground">{p.headline}</p>
          <span className={`mt-2 w-fit rounded-full px-2 py-1 text-[7px] font-semibold text-navy-foreground ${p.c}`}>{p.cta}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-2.5">
        {p.items.map((it) => (
          <div key={it} className="rounded-md bg-card p-1.5">
            <span className={`block size-2.5 rounded-sm ${p.c} opacity-80`} />
            <p className="mt-1 text-[7px] font-semibold text-foreground">{it}</p>
            <span className="mt-1 block h-0.5 w-3/4 rounded bg-foreground/15" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-2 right-2 w-[22%] overflow-hidden rounded-md border-2 border-navy bg-card shadow-lg" aria-hidden>
        <img src={p.img} alt="" loading="lazy" className="h-10 w-full object-cover" />
        <div className="p-1"><span className="block h-1 w-full rounded bg-foreground/60" /><span className={`mt-1 block h-1.5 w-2/3 rounded-full ${p.c}`} /></div>
      </div>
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
            <strong>Please note:</strong> these are fictional sample concepts created to demonstrate design capability. They are not real clients, paid work or endorsements, and any resemblance to real businesses is unintended.
          </p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {demos.map((p) => (
            <article key={p.name} className="group">
              <div className="transition duration-500 group-hover:-translate-y-1.5">
                <BrowserFrame url={p.url}><DemoThumb p={p} /></BrowserFrame>
              </div>
              <p className="mt-5 inline-block rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-navy-foreground">Demo concept — fictional example, not a real client</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{p.kind}</p>
              <h3 className="mt-1.5 text-xl font-medium">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 text-center text-muted-foreground">Every concept can be customised to your own brand — your colours, logo, photos and wording.</p>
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
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Lydiana Digital Solutions helps small businesses establish a clear, credible online presence. Many local businesses rely on word of mouth and social media — a well-made website gives customers one trustworthy place to learn what you do and how to reach you.</p>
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

const emptyEnquiry: Enquiry = { name: "", business: "", email: "", phone: "", service: "", message: "" };

function Contact() {
  const [form, setForm] = useState<Enquiry>(emptyEnquiry);
  const [errs, setErrs] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [opened, setOpened] = useState(false);
  const set = (k: keyof Enquiry) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = validateEnquiry(form);
    setErrs(v);
    if (Object.keys(v).length) return;
    window.location.href = buildMailto(form);
    setOpened(true);
  };
  const field = "mt-1.5 w-full rounded-lg border border-input bg-card px-4 py-3 outline-hidden transition focus:border-teal focus:ring-3 focus:ring-teal/20 aria-invalid:border-destructive";
  const Err = ({ k }: { k: keyof Enquiry }) => (errs[k] ? <span id={`${k}-err`} className="mt-1 block text-xs font-normal text-destructive">{errs[k]}</span> : null);
  const inv = (k: keyof Enquiry) => ({ "aria-invalid": errs[k] ? true : undefined, "aria-describedby": errs[k] ? `${k}-err` : undefined });
  return (
    <section id="contact" className="bg-sand py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="text-3xl font-medium sm:text-4xl">Let's talk about your website.</h2>
          <p className="mt-5 text-lg text-muted-foreground">Request a free consultation with {siteConfig.name} and tell me a little about your business.</p>
          <div className="mt-8 space-y-4">
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-navy p-5 text-navy-foreground transition hover:bg-navy/90">
              <span><span className="block font-medium">Chat on WhatsApp</span><span className="text-sm opacity-80">{siteConfig.whatsappDisplay}</span></span><span aria-hidden>→</span>
            </a>
            <a href={`mailto:${siteConfig.email}`} className="block rounded-xl border border-border bg-card p-5 transition hover:border-teal/50">
              <span className="block text-sm text-muted-foreground">Email</span>
              <span className="mt-1 block break-all font-medium">{siteConfig.email}</span>
            </a>
            <p className="text-sm text-muted-foreground">Based in {siteConfig.location}.</p>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          {opened ? (
            <div role="status" className="py-8 text-center">
              <p className="font-display text-2xl">Almost done</p>
              <p className="mt-3 text-muted-foreground">Your email app should open with your enquiry ready to send. Please press <strong>Send</strong> in your email app to complete it.</p>
              <p className="mt-4 text-sm text-muted-foreground">Didn't open? Email <a className="font-medium text-teal underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or message <a className="font-medium text-teal underline" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp {siteConfig.whatsappDisplay}</a>.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <a href={buildMailto(form)} className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-navy-foreground">Try opening email again</a>
                <button onClick={() => { setOpened(false); setForm(emptyEnquiry); }} className="rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium">Start a new enquiry</button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <p className="rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">Submitting opens your email app with your details filled in, addressed to {siteConfig.email}. Required fields are marked *.</p>
              <label className="block text-sm font-medium">Full name *<input name="name" autoComplete="name" maxLength={100} value={form.name} onChange={set("name")} className={field} {...inv("name")} /><Err k="name" /></label>
              <label className="block text-sm font-medium">Business name <span className="font-normal text-muted-foreground">(optional)</span><input name="business" autoComplete="organization" maxLength={120} value={form.business} onChange={set("business")} className={field} /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">Email *<input type="email" name="email" autoComplete="email" maxLength={160} value={form.email} onChange={set("email")} className={field} {...inv("email")} /><Err k="email" /></label>
                <label className="block text-sm font-medium">Phone / WhatsApp *<input type="tel" name="phone" autoComplete="tel" maxLength={30} value={form.phone} onChange={set("phone")} className={field} {...inv("phone")} /><Err k="phone" /></label>
              </div>
              <label className="block text-sm font-medium">Service needed *
                <select name="service" value={form.service} onChange={set("service")} className={field} {...inv("service")}>
                  <option value="">Choose a service…</option>
                  {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select><Err k="service" />
              </label>
              <label className="block text-sm font-medium">Message *<textarea name="message" rows={4} maxLength={1000} value={form.message} onChange={set("message")} className={field} {...inv("message")} /><Err k="message" /></label>
              <button type="submit" className="w-full rounded-full bg-navy py-3.5 font-medium text-navy-foreground transition hover:bg-navy/90">Open email to send enquiry</button>
              <p className="text-center text-xs text-muted-foreground">Can't use email from this device? Write to <a className="text-teal underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or WhatsApp <a className="text-teal underline" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">{siteConfig.whatsappDisplay}</a>.</p>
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
        <p><span className="font-display text-base text-navy-foreground">Lydiana Digital Solutions</span> · {siteConfig.location}</p>
        <p>© 2026 Lydiana Digital Solutions. All rights reserved.</p>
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
