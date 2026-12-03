import type { LearnerGroup, ProgramType } from "@/lib/types";

export const PROGRAMS: ProgramType[] = [
  "Toddlers & Kids",
  "Teens",
  "Adults",
  "Competitive Training",
  "Water Treading Skills",
];

export const NAV_LINKS = [
  { href: "/programs", label: "Programs" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export const PROGRAM_DETAILS: Record<ProgramType, { description: string; learnerGroup?: LearnerGroup }> = {
  "Toddlers & Kids": {
    description: "Get comfortable in the pool with floating, kicking, and early strokes.",
  },
  Teens: {
    description: "Build stamina and refine breathing, body position, and stroke technique.",
    learnerGroup: "Teens",
  },
  Adults: {
    description: "Start with the basics or get more comfortable swimming full lengths.",
    learnerGroup: "Adults",
  },
  "Competitive Training": {
    description: "Work on efficient turns, pacing, and race-ready technique.",
  },
  "Water Treading Skills": {
    description: "Practise staying afloat and build confidence in deeper water.",
  },
};

export const SESSION_HOURS = [
  { days: "Mon–Fri", times: "6–8 am and 4–6 pm" },
  { days: "Sat–Sun", times: "7–10 am" },
];

export const WHATSAPP_URL = "https://wa.me/254741959888";

export const ROLE_ROUTES = {
  student: "/portal",
  parent: "/portal",
  instructor: "/instructor",
  admin: "/admin",
} as const;
