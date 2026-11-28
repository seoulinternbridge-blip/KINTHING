// All site content that changes often lives here.

export type PartnerKind = "cafe" | "studio" | "space" | "service";

export type Partner = {
  id: number;
  name: string;
  area: string;
  kind: PartnerKind;
  /** position on the illustrative map, in % */
  x: number;
  y: number;
  /** 0 for services */
  capacity: number;
  privateRoom: boolean;
  workshop: boolean;
  description: string;
};

export const partnerKinds: { id: PartnerKind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cafe", label: "Cafés" },
  { id: "studio", label: "Studios" },
  { id: "space", label: "Spaces" },
  { id: "service", label: "Services" },
];

// Sample partners — replace with real pilot partners.
export const partners: Partner[] = [
  { id: 1, name: "Daylight photo studio", area: "Seongsu", kind: "studio", x: 66, y: 38, capacity: 12, privateRoom: true, workshop: true, description: "Bright studio with backdrops and a projector." },
  { id: 2, name: "Café with workshop room", area: "Seongsu", kind: "cafe", x: 72, y: 48, capacity: 16, privateRoom: true, workshop: true, description: "Back room with a long table and a screen, bookable by the hour." },
  { id: 3, name: "Warehouse loft", area: "Seongsu", kind: "space", x: 63, y: 52, capacity: 30, privateRoom: true, workshop: true, description: "Open loft for pop-ups, screenings and larger gatherings." },
  { id: 4, name: "Small-batch catering", area: "Seongsu", kind: "service", x: 74, y: 36, capacity: 0, privateRoom: false, workshop: false, description: "Snacks and drinks for groups of 8 to 40." },
  { id: 5, name: "Art & ceramics studio", area: "Hongdae", kind: "studio", x: 20, y: 44, capacity: 10, privateRoom: true, workshop: true, description: "Equipped studio for hands-on creative classes." },
  { id: 6, name: "Rooftop terrace", area: "Itaewon", kind: "space", x: 47, y: 55, capacity: 25, privateRoom: true, workshop: false, description: "City-view terrace for socials and evening events." },
  { id: 7, name: "Hanok tea house", area: "Jongno", kind: "cafe", x: 43, y: 22, capacity: 12, privateRoom: true, workshop: true, description: "Private tea room for culture talks and language exchanges." },
  { id: 8, name: "Bilingual facilitator", area: "Gangnam", kind: "service", x: 70, y: 80, capacity: 0, privateRoom: false, workshop: false, description: "EN/KO host for mixed local-international groups." },
  { id: 9, name: "Book café seminar room", area: "Mapo", kind: "cafe", x: 25, y: 35, capacity: 20, privateRoom: true, workshop: true, description: "Seminar room with whiteboard for talks and workshops." },
  { id: 10, name: "Brunch café upstairs room", area: "Gangnam", kind: "cafe", x: 62, y: 72, capacity: 14, privateRoom: true, workshop: false, description: "Upstairs room for socials and celebrations." },
];

export const mapAreas: { label: string; x: number; y: number }[] = [
  { label: "MAPO · HONGDAE", x: 8, y: 24 },
  { label: "JONGNO", x: 36, y: 9 },
  { label: "YONGSAN · ITAEWON", x: 33, y: 64 },
  { label: "SEONGDONG · SEONGSU", x: 70, y: 58 },
  { label: "GANGNAM", x: 57, y: 88 },
];

export type EventCategory = "workshop" | "talk" | "social";

export type KinEvent = {
  id: string;
  title: string;
  categories: EventCategory[];
  categoryLabel: string;
  date: string;
  meta: string;
  price: string;
  seatsLabel: string;
  /** 0–100 */
  fill: number;
  /** true = sample card, shown with an EXAMPLE tag */
  example?: boolean;
  image?: string;
  color: string;
};

export const eventCategories: { id: EventCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "workshop", label: "Workshops" },
  { id: "talk", label: "Talks" },
  { id: "social", label: "Socials" },
];

export const events: KinEvent[] = [
  {
    id: "k-fashion",
    title: "K-Fashion: build your own brand",
    categories: ["workshop", "talk"],
    categoryLabel: "WORKSHOP · TALKS",
    date: "DEC 2026",
    meta: "[VENUE], Seoul · with K-fashion pros",
    price: "[PRICE]",
    seatsLabel: "Opening soon",
    fill: 0,
    image: "/photo-workshop.jpg",
    color: "#c9b3f2",
  },
  {
    id: "book-club",
    title: "English–Korean book club",
    categories: ["social"],
    categoryLabel: "BOOK CLUB",
    date: "EVERY THU",
    meta: "Café private room · Mapo",
    price: "Free",
    seatsLabel: "6 / 10 seats",
    fill: 60,
    example: true,
    color: "#6a2bc2",
  },
  {
    id: "ceramics",
    title: "Ceramics for beginners",
    categories: ["workshop"],
    categoryLabel: "WORKSHOP",
    date: "SAT 14:00",
    meta: "Art studio · Hongdae",
    price: "₩35,000",
    seatsLabel: "3 / 8 seats",
    fill: 38,
    example: true,
    color: "#2a1145",
  },
];

export const firstEvent = {
  title: "K-Fashion: build your own brand",
  date: "[DATE] · December 2026",
  venue: "[VENUE], Seoul",
  speakers: "[NAMES]",
  description:
    "Our first KINTHING event: professionals from the K-fashion industry share how to create, position and launch a fashion brand — with talks and hands-on time.",
  program: [
    { n: "01", title: "Talks", text: "Founders share their story" },
    { n: "02", title: "Workshop", text: "Define your brand" },
    { n: "03", title: "Feedback", text: "Pros review your idea" },
  ],
};

export const steps = [
  { title: "Share your idea", text: "A few words — we turn it into a clear brief." },
  { title: "Find your place", text: "Partner venues and services on the map." },
  { title: "Set your tickets", text: "Free or paid — see what you earn." },
  { title: "Promote it", text: "Flyer in one click, our channels, your venue." },
  { title: "Welcome your Kin", text: "Members join, you host and get paid." },
];

export const plans = [
  { name: "Free", price: "₩0", per: "", text: "Create and join events, partner map, flyers, standard 5–10% ticket fee.", tone: "light" },
  { name: "Pro", price: "[PRICE]", per: " / month", text: "Reduced fee, templates, recurring events, stats, unlimited Kin AI.", tone: "kin" },
  { name: "Premium", price: "[PRICE]", per: " / month", text: "For venues and pros: calendar, priority placement, analytics.", tone: "lilac" },
] as const;

export const roles = [
  { id: "creator", name: "Kin Creators", short: "Kin Creator", text: "You have an idea. We give you the tools, the venue and the people to host it.", cta: "Create →", href: "/create", tone: "kin" },
  { id: "member", name: "Kin Members", short: "Kin Member", text: "Locals and internationals discover small-group activities and join in.", cta: "Discover →", href: "/events", tone: "lilac" },
  { id: "partner", name: "Kin Partners", short: "Kin Partner", text: "Cafés, studios and services receive qualified event requests.", cta: "Join →", href: "/map", tone: "ink" },
] as const;
