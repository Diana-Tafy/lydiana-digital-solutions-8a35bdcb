import { describe, expect, it } from "vitest";
import { buildMailto, validateEnquiry } from "../lib/site-config";

const ok = { name: "Thandi", business: "", email: "t@x.co.za", phone: "+27 82 000 0000", service: "Redesign", message: "Hi" };

describe("enquiry", () => {
  it("requires all fields except business", () => {
    expect(validateEnquiry(ok)).toEqual({});
    const e = validateEnquiry({ ...ok, name: "", email: "", phone: "", service: "", message: "" });
    expect(Object.keys(e).sort()).toEqual(["email", "message", "name", "phone", "service"]);
  });
  it("addresses mailto to the owner with details", () => {
    const m = buildMailto(ok);
    expect(m.startsWith("mailto:mavungadiana@gmail.com?")).toBe(true);
    expect(decodeURIComponent(m)).toContain("Phone/WhatsApp: +27 82 000 0000");
  });
});
