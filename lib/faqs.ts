import { site } from "@/lib/site";

/** Answers are drawn from Sparkwize's published information or are general guidance. */
export const faqs = [
  {
    q: "Are you really available 24 hours a day?",
    a: "Yes. Sparkwize is a 24/7 emergency electrician service, 365 days a year. That includes nights, weekends and bank holidays. If you call, we answer.",
  },
  {
    q: "How quickly can an electrician get to me?",
    a: "Our average response time is 45 minutes, from your call to our van at your door. Actual arrival times depend on your location and conditions on the day, and we'll give you an honest estimate when you call.",
  },
  {
    q: "How does your pricing work?",
    a: "Our pricing is fixed and transparent. The price we quote is the price you pay. Always. No nasty surprises when the work is finished.",
  },
  {
    q: "Who will I speak to when I call?",
    a: "Every call is answered by a qualified, insured electrician. No call centres and no runarounds, just someone who understands the problem.",
  },
  {
    q: "Are your electricians insured?",
    a: "Yes. Sparkwize electricians are licensed and fully insured. Every job is covered and every electrician is certified.",
  },
  {
    q: "Which areas do you cover?",
    a: `We serve ${site.area.label}. If you're not sure whether you're within our area, call ${site.phone.display} and we'll tell you straight away.`,
  },
  {
    q: "What if work leaves a mark in my home?",
    a: "That's covered by our Spotless Guarantee. If we leave a mark, we come back and fix it, free. Your home is treated with the same care as our own.",
  },
  {
    q: "My power has gone off. What should I do while I wait?",
    a: "Check whether your neighbours have power too. If the whole street is out, it's likely a network fault: in Great Britain you can call 105 to reach your local network operator. If it's only your property, look at your consumer unit for a tripped switch, but don't keep resetting a switch that trips straight away, and never touch damaged wiring or sockets. Call us and we'll talk you through it.",
  },
  {
    q: "Can I message you instead of calling?",
    a: "Yes. You can message us on WhatsApp, or send an enquiry through our contact form for non-urgent work. For emergencies, calling is always fastest.",
  },
] as const;
