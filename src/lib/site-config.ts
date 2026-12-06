/**
 * Business contact details for Lydiana Digital Solutions.
 * Edit here only; the whole site reads from this file.
 */
export const siteConfig = {
  name: "Lydiana Digital Solutions",
  email: "mavungadiana@gmail.com",
  whatsappDisplay: "+27 63 796 4774",
  whatsappUrl: "https://wa.me/27637964774",
  location: "Pretoria, South Africa",
};

export const services = [
  "New one-page website",
  "Multi-page website",
  "Redesign",
  "Maintenance",
  "Other",
] as const;

export type Enquiry = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export function validateEnquiry(e: Enquiry): Partial<Record<keyof Enquiry, string>> {
  const errs: Partial<Record<keyof Enquiry, string>> = {};
  if (!e.name.trim()) errs.name = "Please enter your full name.";
  if (!e.email.trim()) errs.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email.trim())) errs.email = "Please enter a valid email address.";
  if (!e.phone.trim()) errs.phone = "Please enter your phone or WhatsApp number.";
  else if (!/^[+\d][\d\s()-]{6,}$/.test(e.phone.trim())) errs.phone = "Please enter a valid phone number.";
  if (!e.service) errs.service = "Please choose the service you need.";
  if (!e.message.trim()) errs.message = "Please add a short message.";
  return errs;
}

export function buildMailto(e: Enquiry): string {
  const subject = `Website enquiry: ${e.service} — ${e.name.trim()}${e.business.trim() ? ` (${e.business.trim()})` : ""}`;
  const body = [
    `Full name: ${e.name.trim()}`,
    `Business: ${e.business.trim() || "—"}`,
    `Email: ${e.email.trim()}`,
    `Phone/WhatsApp: ${e.phone.trim()}`,
    `Service needed: ${e.service}`,
    "",
    "Message:",
    e.message.trim(),
  ].join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
