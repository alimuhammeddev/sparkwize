/** Shared enquiry validation, used by both the contact form and the API route. */

import { services } from "@/lib/services";

export const urgencyOptions = ["Emergency (as soon as possible)", "Within a few days", "Planning ahead / quote"] as const;
export const serviceOptions = [...services.map((s) => s.title), "Something else"] as const;

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  urgency: string;
  message: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const UK_PHONE = /^(?:\+44\s?|0044\s?|0)(?:\d\s?){9,10}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export function validateEnquiry(input: Partial<Record<keyof Enquiry, unknown>>): {
  data: Enquiry;
  errors: EnquiryErrors;
} {
  const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const data: Enquiry = {
    name: str(input.name, 100),
    phone: str(input.phone, 30),
    email: str(input.email, 160),
    postcode: str(input.postcode, 10).toUpperCase(),
    service: str(input.service, 80),
    urgency: str(input.urgency, 80),
    message: str(input.message, 2000),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };

  const errors: EnquiryErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!UK_PHONE.test(data.phone.replace(/[()-]/g, ""))) errors.phone = "Please enter a valid UK phone number.";
  if (data.email && !EMAIL.test(data.email)) errors.email = "Please enter a valid email address, or leave it blank.";
  if (data.postcode && !UK_POSTCODE.test(data.postcode)) errors.postcode = "Please enter a valid UK postcode, or leave it blank.";
  if (!(serviceOptions as readonly string[]).includes(data.service)) errors.service = "Please choose a service.";
  if (!(urgencyOptions as readonly string[]).includes(data.urgency)) errors.urgency = "Please tell us how urgent this is.";
  if (data.message.length < 10) errors.message = "Please describe the problem in a few words (at least 10 characters).";
  if (!data.consent) errors.consent = "Please confirm we can use these details to respond to you.";

  return { data, errors };
}
