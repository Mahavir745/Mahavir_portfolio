// WORK EXPERIENCE (auto-updating)
// Every job goes here. `end: null` means "still working here", so the total keeps
// growing by itself, computed in the visitor's browser from today's date (no rebuild,
// no manual edit). When you join another company: set the old job's `end` to a date
// ("YYYY-MM-DD") and add the new job with `end: null`.
export const WORK_PERIODS = [
  { company: "EdZola Technologies", start: "2025-05-05", end: null },
];

function monthsBetween(from, to) {
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  return Math.max(months, 0);
}

// Total months worked, overlapping periods counted once.
export function totalExperienceMonths(periods = WORK_PERIODS, now = new Date()) {
  const ranges = periods
    .map((p) => [new Date(`${p.start}T00:00:00`), p.end ? new Date(`${p.end}T00:00:00`) : now])
    .filter(([from, to]) => from < to)
    .sort((x, y) => x[0] - y[0]);
  const merged = [];
  for (const [from, to] of ranges) {
    const last = merged[merged.length - 1];
    if (last && from <= last[1]) last[1] = new Date(Math.max(last[1], to));
    else merged.push([from, new Date(to)]);
  }
  return merged.reduce((sum, [from, to]) => sum + monthsBetween(from, to), 0);
}

// "1.5+" style label: floors to the nearest half year, so it never overstates.
export function experienceLabel(periods = WORK_PERIODS, now = new Date()) {
  const halfYears = Math.floor(totalExperienceMonths(periods, now) / 6);
  if (halfYears < 1) return "<1";
  const years = halfYears / 2;
  return `${Number.isInteger(years) ? years : years.toFixed(1)}+`;
}

export const HERO_DATA = {
  badge: "Zoho Creator & Catalyst Developer | Full-Stack & AI Engineer",
  name: "Mahavir Kumar Mahato",
  summary:
    "Building low-code enterprise architectures, conversational voice AI platforms, and automated compliance systems from Jharkhand to Coimbatore.",
  stats: [
    { value: experienceLabel(), label: "Years Experience" },
    { value: "3", label: "Production Systems" },
  ],
};

export const JOURNEY_STEPS = [
  {
    id: "fulltime",
    tag: "Present",
    title: "Full-Time Software Engineer — EdZola & ZoLabs AI",
    place: "Coimbatore, Tamil Nadu",
    description:
      "Building conversational voice AI platforms, multi-channel WhatsApp/SMS voice follow-up systems on Zoho Catalyst, and DPDP compliance automation.",
  },
  {
    id: "internship",
    tag: "Industry Entry",
    title: "EdZola Technologies — 6-Month Internship",
    place: "Coimbatore",
    description:
      "Zoho Creator, Deluge scripting, NGO workflow digitization, API integration.",
  },
  {
    id: "hva",
    tag: "Applied Training",
    title: "HVA (Hyperverge Academy)",
    place: "",
    description:
      "Deep software architecture, full-stack programming, and software engineering principles.",
  },
  {
    id: "navgurukul",
    tag: "Foundation",
    title: "NavGurukul — Software Programming Foundation",
    place: "",
    description:
      "~1.5 years residential full-stack programming program. Python, JavaScript, peer learning, problem solving.",
  },
  {
    id: "roots",
    tag: "Starting Point",
    title: "12th Standard — Starting Point",
    place: "Jharkhand",
    description:
      "Driven by curiosity, learning to code and choosing hands-on engineering over traditional routes.",
  },
];

export const EXPERIENCES = [
  {
    id: "zolabs",
    period: "Present",
    stack: ["React", "TypeScript", "Python", "FastAPI", "Zoho Catalyst"],
    role: "Software Developer: Full-Stack & AI",
    company: "EdZola Technologies & ZoLabs AI (Present)",
    highlights: [
      "Conversational voice AI platforms",
      { text: "WhatsApp/SMS voice follow-up", url: "https://www.edzola.com/dozai", label: "Dozai" },
      "Python, FastAPI, React, TypeScript",
      "Deluge scripting",
      { text: "DPDP Act compliance", url: "https://www.edzola.com/zolashield", label: "ZolaShield" },
    ],
  },
  {
    id: "intern",
    period: "6 Months",
    stack: ["Zoho Creator", "Deluge", "REST APIs"],
    role: "Zoho Creator Developer Intern",
    company: "EdZola Technologies (6-Month Internship)",
    highlights: [
      "Custom low-code CRM & MIS apps",
      "Deluge scripting, workflow automation",
      "API integration with external tools",
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "zolabs-platform",
    cover: "voice",
    title: "ZoLabs.ai: Conversational AI Platform",
    tag: "2025 - Present",
    window: "ZoLabs · Study",
    short: "AI interviews for research: a study runs from design to evidence, with every finding traced to the voice behind it.",
    problem:
      "Static forms and manual calling teams give slow, shallow research that is hard to verify.",
    built:
      "Full-stack and AI work on the study platform: React + TypeScript interfaces and Python + FastAPI GPT pipelines that run interviews and turn them into evidence.",
    facts: ["11 languages", "Evidence trail", "Reach report", "Spoken consent", "API"],
    stack: ["React", "TypeScript", "Python", "FastAPI", "OpenAI GPT", "REST APIs"],
    links: [{ label: "ZoLabs.ai", url: "https://zolabs.ai" }],
  },
  {
    id: "enterprise-followup",
    cover: "channels",
    title: "Enterprise AI Follow-Up & Data Collection Platform",
    tag: "Stealth, EdZola",
    short:
      "Multi-channel automated agentic workflows via WhatsApp, SMS, and voice on Zoho Catalyst.",
    problem:
      "Field teams struggle to follow up on time and capture structured data across fragmented channels.",
    built:
      "A multi-channel agentic platform on Zoho Catalyst: WhatsApp, SMS web-links and voice, driven by serverless Python workflows and automated follow-up scheduling.",
    window: "DozAI · Follow-up",
    facts: ["WhatsApp", "SMS web-links", "Voice", "Zoho Catalyst"],
    stack: ["Zoho Catalyst", "Python", "WhatsApp", "SMS Web-Links", "Voice AI", "Serverless"],
    links: [{ label: "Dozai", url: "https://www.edzola.com/dozai" }],
  },
  {
    id: "zolashield",
    cover: "shield",
    title: "ZolaShield: DPDP Compliance AI Agent",
    tag: "EdZola",
    short: "Automated consent tracking and data privacy workflow automation for EdZola.",
    problem:
      "Organisations under India's DPDP Act need consent tracking and auditable compliance without manual overhead.",
    built:
      "An end-to-end compliance AI agent: automated consent requests, secure data-handling guardrails and granular audit trails.",
    window: "ZolaShield · Compliance",
    facts: ["Consent", "Guardrails", "Audit trail", "DPDP Act"],
    stack: ["DPDP Act", "AI Agents", "Consent Automation", "Audit Trails", "Python"],
    links: [{ label: "ZolaShield", url: "https://www.edzola.com/zolashield" }],
  },
];

export const GITHUB_PROFILE_URL = "https://github.com/Mahavir745";

// Curated from github.com/Mahavir745. `live` is set only where a deployed URL exists.
export const OPEN_SOURCE_REPOS = [
  {
    name: "zolabs_creator_extension",
    cover: "creator",
    kind: "Zoho Creator Widget",
    description:
      "React widget for Zoho Creator: pick a form, start an AI call, follow the live transcript, and create the record from the parsed answers.",
    chips: ["React", "Vite", "Zoho Creator"],
    url: "https://github.com/Mahavir745/zolabs_creator_extension",
    updated: "2026-12-17",
  },
  {
    name: "edvoice-widget",
    cover: "widget",
    kind: "Voice Widget",
    description:
      "Reusable Zoho Creator widget that fills any form by voice: one answer at a time, parsed and submitted as a record.",
    chips: ["JavaScript", "Zoho Creator", "Voice"],
    url: "https://github.com/Mahavir745/edvoice-widget",
    updated: "2026-12-17",
  },
  {
    name: "ZoLabs Mobile App",
    cover: "mobile",
    kind: "Mobile App",
    description: "Mobile app for the ZoLabs.ai conversational AI platform.",
    chips: ["Mobile", "Voice AI"],
    url: "",
    live: "https://zolabs.ai",
    updated: "",
  },
  {
    name: "Voice-agents-analysis",
    cover: "research",
    kind: "Voice AI Research",
    description:
      "Speech-to-speech bake-off comparing OpenAI Realtime, Gemini Live and Sarvam on voice conversations, mainly Indian languages.",
    chips: ["TypeScript", "OpenAI", "Gemini"],
    url: "https://github.com/Mahavir745/Voice-agents-analysis",
    updated: "2026-11-25",
  },
  {
    name: "ngo-demo-website",
    cover: "web",
    kind: "Web App",
    description: "Demo website for an NGO, built with React and Vite and deployed on Vercel.",
    chips: ["React", "Vite"],
    url: "https://github.com/Mahavir745/ngo-demo-website",
    live: "https://ngo-demo-website-beige.vercel.app",
    updated: "2026-08-15",
  },
  {
    name: "Mahavir_portfolio",
    cover: "portfolio",
    kind: "Portfolio",
    description: "This portfolio: React, Vite and Tailwind CSS, deployed on Vercel.",
    chips: ["React", "Tailwind", "Vite"],
    url: "https://github.com/Mahavir745/Mahavir_portfolio",
    live: "https://mahavir-portfolio.vercel.app",
    updated: "2026-07-26",
  },
];

export const SKILL_GROUPS = [
  {
    id: "zoho-cloud",
    category: "Zoho & Cloud",
    blurb: "Low-code platforms and serverless backends shipped for NGO and enterprise clients.",
    skills: ["Zoho Creator", "Zoho Catalyst", "Zoho CRM", "Zoho Cliq", "Deluge Scripting", "invokeURL", "Connections"],
  },
  {
    id: "dev-ai",
    category: "Development & AI",
    blurb: "Full-stack interfaces and the AI pipelines behind them.",
    skills: ["React.js", "TypeScript", "JavaScript", "Python", "FastAPI", "OpenAI/GPT", "Claude"],
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    blurb: "Everyday tooling for building, testing and shipping.",
    skills: ["Git", "GitHub", "REST APIs", "Postman", "Linux", "Serverless"],
  },
  {
    id: "domain",
    category: "Domain & Compliance",
    blurb: "Compliance-aware systems and agent workflows.",
    skills: ["DPDP Act", "Agentic Workflows", "Low-Code Architecture", "MIS Systems"],
  },
];

export const CERTIFICATIONS = [
  {
    id: "claude-foundation",
    title: "Claude Certified Developer Foundation",
    issuer: "Anthropic",
    badge: "Credly Verified",
    linkLabel: "Verify on Credly",
    url: "https://www.credly.com/badges/1bca15ec-a836-47c5-8ea9-c0007d62f5dc",
  },
  {
    id: "meraki-python",
    title: "Python Learning Program",
    issuer: "Meraki Navgurukul",
    badge: "Jan 2023 - Mar 2023",
    linkLabel: "View Certificate",
    url: "https://drive.google.com/file/d/1Q23HpBD2KX6WHTtFq5lpQGX-Nvbxt0AN/view?usp=drivesdk",
  },
];

export const CONTACT_INFO = {
  // Email and phone live in Vercel environment variables, served by api/contact.js after Turnstile.
  linkedin: "https://www.linkedin.com/in/mahavir-kumar-mahato-4a6754297/",
  github: "https://github.com/Mahavir745",
  location: "Jharkhand & Coimbatore, India",
};

export const SERVICES = [
  {
    id: "zoho",
    title: "Zoho Creator & Catalyst",
    text: "Low-code CRM and MIS apps, Deluge automation and serverless backends.",
  },
  {
    id: "voice",
    title: "Conversational Voice AI",
    text: "AI voice calls, WhatsApp and SMS follow-ups that replace static forms.",
  },
  {
    id: "compliance",
    title: "Compliance Automation",
    text: "DPDP consent tracking, data guardrails and audit trails.",
  },
];

export const DOZAI = {
  url: "https://www.edzola.com/dozai",
  title: "DozAI: Give AI a mission. Keep the rules.",
  text: "AI agents that carry out the follow-up work your team repeats every cycle: person by person, over WhatsApp, phone and email, under rules they cannot change.",
  parts: ["Mission", "Agent", "Expertise", "Integrations", "Ground rules"],
  safeguards: [
    "Works with anonymous case IDs, never your database",
    "Sensitive actions wait for a person's approval",
    "Every message, call and decision on record",
  ],
};
