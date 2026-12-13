export const siteConfig = {
  name: "Curious Office",
  tagline: "Seed-stage investing in AI-first companies. Building and investing since 2007.",
  description:
    "We believe the best seed stage investor partners are builders themselves. We work alongside founders from the earliest stages — providing capital, strategic guidance, and decades of experience building digital products. Founded and operated by Kelly Smith. Based in Meridian, Idaho.",
};

export const focusAreas = [
  "Telehealth Applications",
  "AI-driven Agents & Infrastructure",
  "AI-enabled Healthcare & Biotech",
  "Next-generation Consumer Applications",
  "Advanced GTM-Engineering (Lead Gen) Pipelines",
  "Services & E-commerce",
];

export const ventures = [
  {
    name: "Teligant",
    url: "https://www.teligant.com",
    description: "Advanced telehealth commerce platform",
  },
  {
    name: "Hedfirst",
    url: "https://www.hedfirst.com",
    description:
      "Telehealth combining licensed providers with AI-driven analysis, labs, and prescriptions",
  },
  {
    name: "Axacraft",
    url: "https://www.axacraft.com",
    description: "Digital studio, launched 2022. Clients include LG",
  },
  {
    name: "Zeitcore",
    url: "https://www.zeitcore.com",
    description: "Purpose-built data hub for Shopify Plus merchants",
  },
  {
    name: "Pitform",
    url: "https://pitform.com",
    description:
      "Operating system for automotive event organizers — registration, check-in, voting, and results",
  },
  {
    name: "TradeCraft Agents",
    url: "https://tradecraftagents.com",
    description:
      "Websites, local search, and ads for local service businesses, counted in booked jobs",
  },
];

export type PortfolioCompany = {
  name: string;
  acquirer?: string;
  year?: string;
  note?: string;
};

// One list, ordered by weight: sold companies first (best-known acquirers
// lead), then private companies by capital raised. The right column only ever
// says "acquirer + year" or "raised $N"; leave it blank when neither is known.
// If the counts change, update the summary line in page.tsx and llms.txt.
export const portfolio: PortfolioCompany[] = [
  { name: "Shelfari", acquirer: "Amazon", year: "2008" },
  { name: "Sparkbuy", acquirer: "Google", year: "2011" },
  { name: "thePlatform", acquirer: "Comcast", year: "2006" },
  { name: "Fanzter", acquirer: "ESPN", year: "2014" },
  { name: "Buuteeq", acquirer: "Priceline", year: "2014" },
  { name: "Moz", acquirer: "iContact", year: "2021" },
  { name: "Imagekind", acquirer: "CafePress", year: "2008" },
  { name: "Elli", acquirer: "The Knot" },
  { name: "Wishpot", acquirer: "Lockerz", year: "2012" },
  { name: "Inkd", acquirer: "AlphaGraphics", year: "2013" },
  { name: "Zapd", acquirer: "RealSelf", year: "2013" },
  { name: "MadRaces", acquirer: "Betaworks" },
  { name: "FeedDigest", acquirer: "Informer Technologies", year: "2007" },
  { name: "Bonanza", note: "sold 2023" },
  { name: "RealSelf", note: "raised $42M" },
  { name: "Glympse", note: "raised $31M" },
  { name: "Freak'n Genius", note: "raised $1.25M" },
  { name: "ooBible", note: "raised $600K" },
  { name: "Rouxbe" },
  { name: "Scoutzie" },
];

export const contact = {
  email: "kelly@curiousoffice.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/kellysmith" },
    { label: "Instagram", href: "https://www.instagram.com/curiousoffice" },
    { label: "kellysmith.com", href: "https://www.kellysmith.com" },
  ],
};
