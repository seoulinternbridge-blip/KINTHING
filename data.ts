export type EventCategory = "workshop" | "talk" | "social";

export type KinEvent = {
  id: string;
  categories: EventCategory[];
  date: string;
  label: string;
  title: string;
  meta: string;
  seats: string;
  fill: number; // % of seats taken
  price: string;
  image?: string;
  color?: string;
  example?: boolean;
};

export const events: KinEvent[] = [
  {
    id: "k-fashion",
    categories: ["workshop", "talk"],
    date: "DEC 2026",
    label: "WORKSHOP · TALKS",
    title: "K-Fashion: build your own brand",
    meta: "[VENUE], Seoul · with K-fashion pros",
    seats: "Opening soon",
    fill: 0,
    price: "[PRICE]",
    image: "/images/creators.jpg",
  },
  {
    id: "book-club",
    categories: ["social"],
    date: "EVERY THU",
    label: "BOOK CLUB",
    title: "English–Korean book club",
    meta: "Café private room · Mapo",
    seats: "6 / 10 seats",
    fill: 60,
    price: "Free",
    color: "#6A2BC2",
    example: true,
  },
  {
    id: "ceramics",
    categories: ["workshop"],
    date: "SAT 14:00",
    label: "WORKSHOP",
    title: "Ceramics for beginners",
    meta: "Art studio · Hongdae",
    seats: "3 / 8 seats",
    fill: 38,
    price: "₩35,000",
    color: "#B9C6F7",
    example: true,
  },
];

export type PartnerCategory = "cafe" | "studio" | "space" | "service";

export type Partner = {
  category: PartnerCategory;
  x: number; // % position on the illustrative map
  y: number;
  name: string;
  area: string;
  description: string;
  capacity: number; // 0 = service
  privateRoom: boolean;
};

export const partnerCategoryNames: Record<PartnerCategory, string> = {
  cafe: "Café",
  studio: "Studio",
  space: "Space",
  service: "Service",
};

export const partners: Partner[] = [
  { category: "studio", x: 66, y: 38, name: "Daylight photo studio", area: "Seongsu", description: "Bright studio with backdrops and a projector.", capacity: 12, privateRoom: true },
  { category: "cafe", x: 72, y: 48, name: "Café with workshop room", area: "Seongsu", description: "Back room with a long table and screen, bookable by the hour.", capacity: 16, privateRoom: true },
  { category: "space", x: 63, y: 52, name: "Warehouse loft", area: "Seongsu", description: "Open loft for pop-ups, screenings and larger gatherings.", capacity: 30, privateRoom: true },
  { category: "service", x: 74, y: 36, name: "Small-batch catering", area: "Seongsu", description: "Snacks and drinks for groups of 8 to 40.", capacity: 0, privateRoom: false },
  { category: "studio", x: 20, y: 44, name: "Art & ceramics studio", area: "Hongdae", description: "Equipped studio for hands-on creative classes.", capacity: 10, privateRoom: true },
  { category: "space", x: 47, y: 55, name: "Rooftop terrace", area: "Itaewon", description: "City-view terrace for socials and evening events.", capacity: 25, privateRoom: true },
  { category: "cafe", x: 43, y: 22, name: "Hanok tea house", area: "Jongno", description: "Private tea room for culture talks and language exchanges.", capacity: 12, privateRoom: true },
  { category: "service", x: 70, y: 80, name: "Bilingual facilitator", area: "Gangnam", description: "EN/KO host for mixed local-international groups.", capacity: 0, privateRoom: false },
  { category: "cafe", x: 25, y: 35, name: "Book café seminar room", area: "Mapo", description: "Seminar room with whiteboard for talks and workshops.", capacity: 20, privateRoom: true },
  { category: "cafe", x: 62, y: 72, name: "Brunch café upstairs room", area: "Gangnam", description: "Upstairs room for socials and celebrations.", capacity: 14, privateRoom: true },
];

export const won = (n: number) => "₩" + Math.round(n).toLocaleString("en-US");
