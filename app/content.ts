import { posterSizes } from "./poster-sizes";

// All the text and work shown on the site. Edit here; the layout is in page.tsx.

/** Poster groups. `match` is the start of the file names in public/img/posters. */
const posterGroups = [
  { filter: "Snacks", title: "Lay's", match: "p01" },
  { filter: "Drinks", title: "Coffee & drinks", match: "p02" },
  { filter: "Restaurants", title: "Ramen", match: "p05" },
  { filter: "Delivery", title: "Delivery", match: "p06" },
  { filter: "3D", title: "3D modeling", match: "p09" },
  { filter: "Holidays", title: "Khmer holiday", match: "p07" },
  { filter: "Snacks", title: "Cocomo", match: "p03" },
  { filter: "Products", title: "Product", match: "p04" },
  { filter: "Restaurants", title: "Western restaurant", match: "p10" },
  { filter: "Holidays", title: "Holiday portrait", match: "p08" },
];

export type Poster = { src: string; width: number; height: number; title: string; filter: string; alt: string };

const grouped: Poster[][] = posterGroups.map((group) =>
  Object.entries(posterSizes)
    .filter(([file]) => file.startsWith(group.match))
    .map(([file, [width, height]], index) => ({
      src: `/img/posters/${file}.webp`, width, height, title: group.title, filter: group.filter, alt: `${group.title} poster ${index + 1}`,
    })),
);

/** One from each group in turn, so the wall is always a mix of colors. */
export const posters: Poster[] = Array.from({ length: Math.max(...grouped.map((group) => group.length)) })
  .flatMap((_, turn) => grouped.map((group) => group[turn]))
  .filter(Boolean);

export const filters = ["All", ...Array.from(new Set(posterGroups.map((group) => group.filter)))];

export const ticker = ["DESIGN", "DEVELOPMENT", "AI EXPLORATION", "VIDEO", "PHOTOGRAPHY", "MOTION"];

export const facts = [
  { label: "Based in", value: "Phnom Penh, Cambodia" },
  { label: "Studying", value: "Information Technology" },
  { label: "Languages", value: "Khmer, English" },
  { label: "Interests", value: "Research, Pinterest, football, creative work, movies" },
];

/** `glyph` is the big outlined character on the panel. `note` is an optional short label beside the name. */
export const skills: { name: string; glyph: string; note?: string; description: string; items: string[] }[] = [
  {
    name: "Graphic Design & Creative Skills", glyph: "Aa", note: "Strong area",
    description: "Creating campaign artwork, product promotions, layouts, and visual content that communicate clearly.",
    items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects", "Canva", "Figma UI/UX Design", "Poster & Banner Design", "Branding & Logo Design", "Product Mockup Design", "Photo Editing & Retouching", "Social Media Design", "Typography"],
  },
  {
    name: "Programming & Software Development", glyph: "{ }", note: "Technical skills",
    description: "Building practical web and mobile experiences while growing across frontend and backend engineering.",
    items: ["Java", "Java Spring Boot", "Python", "Flask", "Flutter", "Dart", "HTML, CSS, JavaScript", "Next.js", "SQLite & MySQL", "Git & GitHub", "Vercel"],
  },
  {
    name: "AI & Technology", glyph: "AI",
    description: "Exploring AI-assisted workflows, automation, and emerging tools that connect creativity with technology.",
    items: ["AI Tool Integration", "Prompt Engineering", "AI Image Generation", "AI Video Generation", "Expert Systems", "Forward Chaining", "Gemini API Integration", "AI Application Development", "Python AI Projects"],
  },
  {
    name: "Digital Media & Marketing", glyph: "@",
    description: "Shooting, editing, and publishing content, and managing company pages.",
    items: ["Video Editing (CapCut, After Effects)", "Photography", "Facebook Page Management", "TikTok Content Creation", "Social Media Marketing", "Advertising Design", "Promotional Content Creation"],
  },
  {
    name: "Professional & Business Skills", glyph: "&",
    description: "Planning the work, solving problems, and building together with a team.",
    items: ["Creative Problem Solving", "UI/UX Planning", "Project Management", "Team Collaboration", "Technical Research", "Product Development"],
  },
];

const techStack = ["Photoshop", "Illustrator", "After Effects", "CapCut", "Figma", "Java", "Spring Boot", "Flutter", "MySQL", "Next.js", "Git", "AI tools"];

/** The tools circle: 8 on the outer ring, the rest on the inner one. Radius is % of the circle. */
export const orbitRings = [
  { className: "orbit-outer", radius: 47, tools: techStack.slice(0, 8) },
  { className: "orbit-inner", radius: 28, tools: techStack.slice(8) },
];

export const experience = [
  { years: "2025 — 2026", role: "Graphic Designer · Cameraman", company: "U-Well Cambodia Company", detail: "Created graphic designs and video content, and managed the company page and TikTok." },
  { years: "2023 — 2024", role: "Graphic Designer · Cameraman", company: "Cambo Decor App", detail: "Produced graphic design and camera content, and managed the page and TikTok." },
];

export const education = [
  { years: "2024 — Present", name: "Norton University", detail: "Information Technology, Year 3" },
  { years: "2024 — 2025", name: "SNS Inspire Architecture School", detail: "Architecture studies" },
  { years: "2019 — 2022", name: "Preah Suramarit Buddhism High School", detail: "High school" },
  { years: "2017 — 2019", name: "Svay Chrom Secondary School", detail: "Secondary school" },
  { years: "2015 — 2017", name: "Chrach Primary School", detail: "Primary school" },
];

export const faqs = [
  { question: "What kind of work do you take on?", answer: "Campaign graphics, product promotions, social content, photography, video, and creative web experiences." },
  { question: "Are you available for collaboration?", answer: "Yes. I am open to focused creative projects, content collaborations, and opportunities to grow through real work." },
  { question: "Where are you based?", answer: "Phnom Penh, Cambodia. Remote collaboration is possible for the right project." },
  { question: "How should I get in touch?", answer: "Email me at searvantha@gmail.com or reach out through Telegram for a quick conversation." },
];
