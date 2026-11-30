export const SHOP_EMAIL = "customerservice@miamidadescreenprinting.com";
export const SHOP_SITE = "https://miamidadescreenprinting.com";
export const PHONE_DISPLAY = "(786) 933-1648";
export const PHONE_TEL = "+17869331648";
export const MAIL_SUBJECT = "Custom apparel quote request";
export const MAPS_URL = "https://maps.app.goo.gl/d9iQYLea5eMJ7Cdo8";

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const HOURS = "9 am – 7 pm";

export type ContactDraft = {
  name: string;
  phone: string;
  email: string;
  address: string;
  message: string;
};

export const emptyContact: ContactDraft = {
  name: "",
  phone: "",
  email: "",
  address: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(draft: ContactDraft): Partial<Record<keyof ContactDraft, string>> {
  const errors: Partial<Record<keyof ContactDraft, string>> = {};
  (Object.keys(emptyContact) as (keyof ContactDraft)[]).forEach((key) => {
    if (!draft[key].trim()) errors[key] = "This field is required.";
  });
  if (draft.email.trim() && !EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  return errors;
}

export function buildQuoteRequest(draft: ContactDraft): string {
  return [
    "Hi Miami Dade Screen Printing,",
    "",
    "I'd like a quote for a custom apparel project.",
    "",
    `Name: ${draft.name.trim()}`,
    `Phone: ${draft.phone.trim()}`,
    `Email: ${draft.email.trim()}`,
    `Address: ${draft.address.trim()}`,
    "",
    "Message:",
    draft.message.trim(),
  ].join("\n");
}

export function mailtoHref(body: string): string {
  return `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(body)}`;
}
