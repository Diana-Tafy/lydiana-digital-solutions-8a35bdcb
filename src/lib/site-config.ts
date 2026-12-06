/**
 * SETUP NOTE — edit these before publishing.
 * Every value below is a PLACEHOLDER. Replace with real details.
 * While `whatsappNumber` is empty, the WhatsApp button shows a placeholder state.
 * Number format: international digits only, e.g. "27XXXXXXXXX".
 */
export const siteConfig = {
  email: "hello@yourdomain.co.za", // placeholder
  emailIsPlaceholder: true,
  whatsappNumber: "", // [Add WhatsApp number]
  location: "Pretoria, South Africa",
};

export const whatsappHref = (n: string) =>
  `https://wa.me/${n.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Lydia, I'd like to chat about a website.")}`;
