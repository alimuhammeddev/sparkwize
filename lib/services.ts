import type { StaticImageData } from "next/image";
import type { LucideIcon } from "lucide-react";
import { Cable, ClipboardCheck, Lightbulb, Power, ShieldCheck, Zap } from "lucide-react";

import powerOutage from "@/public/images/power-outage.jpg";
import fuseBox from "@/public/images/fuse-box.jpg";
import wiringSockets from "@/public/images/wiring-sockets.jpg";
import lighting from "@/public/images/lighting.jpg";
import safetyInspections from "@/public/images/safety-inspections.jpg";
import surgeProtection from "@/public/images/surge-protection.jpg";

export type Service = {
  slug: string;
  title: string;
  /** Verbatim description from the existing Sparkwize website. */
  summary: string;
  icon: LucideIcon;
  image: StaticImageData;
  imageAlt: string;
  /** SEO */
  metaTitle: string;
  metaDescription: string;
  /** Detail-page content: general, factual guidance, not business claims. */
  intro: string;
  scope: string[];
  signs: { title: string; body: string }[];
  safety?: string;
};

export const services: Service[] = [
  {
    slug: "power-outage-response",
    title: "Power Outage Response",
    summary:
      "Complete blackout diagnostics and restoration. We trace the fault and restore power fast.",
    icon: Power,
    image: powerOutage,
    imageAlt: "Electricity pylons and power lines silhouetted against an evening sky",
    metaTitle: "Emergency Power Outage Electrician in Oxford",
    metaDescription:
      "Lost power at home or work? Sparkwize provides 24/7 emergency power outage response across Oxford, with a 45-minute average response and fixed pricing.",
    intro:
      "A total loss of power is disorientating, especially at night. Our electricians diagnose why the supply has failed inside your property, trace the fault methodically and restore power safely.",
    scope: [
      "Full blackout diagnostics inside the property",
      "Tracing faults across circuits, appliances and the consumer unit",
      "Safe isolation of faulty circuits so the rest of the property can be restored",
      "Clear explanation of what failed and why",
      "Homes and business premises",
    ],
    signs: [
      {
        title: "Only your property is affected",
        body: "If neighbours still have power, the fault is very likely inside your property. That is where an electrician can help.",
      },
      {
        title: "The main switch keeps tripping",
        body: "A consumer unit that will not reset usually points to a fault on one of the circuits that needs to be found and isolated.",
      },
      {
        title: "Partial power loss",
        body: "Some rooms or appliances working while others are dead often means a single circuit has tripped or failed.",
      },
    ],
    safety:
      "If your whole street is dark, the fault is probably with the local network. In Great Britain you can call 105, the free national power cut number, to reach your network operator.",
  },
  {
    slug: "fuse-box-breaker-repair",
    title: "Fuse Box & Breaker Repair",
    summary:
      "Tripped breakers, blown fuses, and consumer unit replacements handled professionally.",
    icon: Zap,
    image: fuseBox,
    imageAlt: "Close-up of circuit breakers and wiring inside a consumer unit",
    metaTitle: "Fuse Box, Breaker & Consumer Unit Repair in Oxford",
    metaDescription:
      "Tripped breakers, blown fuses or an ageing fuse box? Sparkwize handles repairs and consumer unit replacements across Oxford, 24/7, with fixed pricing.",
    intro:
      "Your consumer unit, often called the fuse box, protects every circuit in the building. When breakers keep tripping or fuses blow, it is a warning sign worth taking seriously.",
    scope: [
      "Diagnosing breakers and RCDs that trip repeatedly",
      "Replacing blown fuses and faulty breakers",
      "Consumer unit replacements",
      "Identifying the circuit or appliance causing the fault",
      "Testing after the work is complete",
    ],
    signs: [
      {
        title: "Breakers trip repeatedly",
        body: "Occasional trips happen, but a breaker that trips again and again is protecting you from a fault that has not gone away.",
      },
      {
        title: "Old rewireable fuses",
        body: "Older fuse boxes with fuse wire may offer less protection than a modern consumer unit with RCD protection.",
      },
      {
        title: "Burning smells or buzzing",
        body: "Heat, scorch marks, crackling or buzzing near the fuse box need urgent attention from a qualified electrician.",
      },
    ],
    safety:
      "Never keep forcing a breaker back on if it trips straight away. Leave it off and call an electrician.",
  },
  {
    slug: "faulty-wiring-sockets",
    title: "Faulty Wiring & Sockets",
    summary:
      "Dangerous wiring identified and replaced. Socket repairs and full rewiring available.",
    icon: Cable,
    image: wiringSockets,
    imageAlt: "Electrician in a hard hat and gloves testing electrical equipment on a wall",
    metaTitle: "Faulty Wiring & Socket Repair Electrician in Oxford",
    metaDescription:
      "Scorched sockets, flickering power or dangerous wiring? Sparkwize identifies and replaces faulty wiring and repairs sockets across Oxford. Full rewiring available.",
    intro:
      "Faulty wiring is one of the most common causes of electrical fires. We find dangerous wiring, replace it properly and repair damaged sockets, and we can carry out full rewires.",
    scope: [
      "Locating and replacing dangerous or damaged wiring",
      "Socket and switch repairs and replacements",
      "Full rewiring",
      "Fault-finding on dead or intermittent circuits",
      "Testing to confirm circuits are safe",
    ],
    signs: [
      {
        title: "Scorch marks or hot sockets",
        body: "Discolouration, melting or warmth around a socket or plug is a sign of overheating. Stop using it.",
      },
      {
        title: "Sparks, crackles or smells",
        body: "Sparking when plugging in, crackling sounds or a fishy, burning smell can all indicate a wiring fault.",
      },
      {
        title: "Loose or damaged sockets",
        body: "Sockets that move in the wall, have cracked faceplates or hold plugs loosely should be repaired.",
      },
    ],
  },
  {
    slug: "lighting-failures",
    title: "Lighting Failures",
    summary:
      "Interior and exterior lighting diagnostics, repairs, and smart lighting installation.",
    icon: Lightbulb,
    image: lighting,
    imageAlt: "Warm Edison filament bulbs hanging at different heights",
    metaTitle: "Lighting Repair & Smart Lighting Electrician in Oxford",
    metaDescription:
      "Lights not working, flickering or tripping the circuit? Sparkwize diagnoses and repairs interior and exterior lighting and installs smart lighting across Oxford.",
    intro:
      "From a single dead circuit to flickering fittings and failed outdoor lights, we diagnose lighting faults, repair them properly and can install smart lighting.",
    scope: [
      "Interior lighting diagnostics and repairs",
      "Exterior and garden lighting repairs",
      "Lighting circuits that trip or will not reset",
      "Switch and fitting replacement",
      "Smart lighting installation",
    ],
    signs: [
      {
        title: "Flickering or dimming",
        body: "Persistent flicker that is not fixed by a new bulb can indicate a loose connection or a fault on the circuit.",
      },
      {
        title: "Lights trip the circuit",
        body: "If turning on a light trips the breaker, there is a fault in the fitting, the switch or the wiring.",
      },
      {
        title: "Outdoor lights failing",
        body: "Exterior lighting is exposed to weather, and water ingress is a common cause of failures and trips.",
      },
    ],
  },
  {
    slug: "safety-inspections",
    title: "Safety Inspections",
    summary:
      "EICR certificates, PAT testing, and full electrical safety audits for homes and businesses.",
    icon: ClipboardCheck,
    image: safetyInspections,
    imageAlt: "Person reviewing technical drawings beside a toolbox and testing equipment",
    metaTitle: "EICR, PAT Testing & Electrical Safety Inspections in Oxford",
    metaDescription:
      "EICR certificates, PAT testing and full electrical safety audits for homes, landlords and businesses in Oxford and surrounding areas, from Sparkwize.",
    intro:
      "Regular inspection is the best way to catch problems before they become emergencies. We carry out EICRs, PAT testing and full electrical safety audits for homes and businesses.",
    scope: [
      "Electrical Installation Condition Reports (EICR)",
      "PAT testing of portable appliances",
      "Full electrical safety audits",
      "Inspections for homes, landlords and businesses",
      "A clear written record of the findings",
    ],
    signs: [
      {
        title: "Letting a property",
        body: "In England, private landlords must have the electrical installation inspected and tested at least every five years.",
      },
      {
        title: "Buying or moving home",
        body: "An EICR gives you a clear picture of the condition of an installation you are taking on.",
      },
      {
        title: "Running a workplace",
        body: "Employers have a duty to keep electrical systems and equipment safe, and inspections and PAT testing help demonstrate this.",
      },
    ],
  },
  {
    slug: "surge-protection",
    title: "Surge Protection",
    summary:
      "Whole-house surge protection installation to safeguard your electronics and appliances.",
    icon: ShieldCheck,
    image: surgeProtection,
    imageAlt: "Macro view of a green printed circuit board",
    metaTitle: "Whole-House Surge Protection Installation in Oxford",
    metaDescription:
      "Protect your electronics and appliances with whole-house surge protection, installed by Sparkwize's insured, certified electricians across Oxford.",
    intro:
      "Modern homes are full of sensitive electronics. A surge protection device fitted at the consumer unit helps protect everything connected to your installation from damaging voltage spikes.",
    scope: [
      "Whole-house surge protection device (SPD) installation",
      "Assessment of your existing consumer unit",
      "Protection for electronics and appliances",
      "Testing after installation",
    ],
    signs: [
      {
        title: "Lots of sensitive electronics",
        body: "Computers, TVs, smart home devices and modern appliances all contain electronics that can be damaged by surges.",
      },
      {
        title: "Upgrading your consumer unit",
        body: "A consumer unit replacement is a natural moment to add surge protection.",
      },
      {
        title: "Working from home",
        body: "If your livelihood depends on your equipment, surge protection is a sensible safeguard.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
