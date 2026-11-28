import { supabase } from "./supabase";
import {
  events as fallbackEvents,
  partners as fallbackPartners,
  type EventCategory,
  type KinEvent,
  type Partner,
  type PartnerCategory,
} from "./data";

type EventRow = {
  id: string;
  categories: string[];
  date_label: string;
  label: string;
  title: string;
  meta: string;
  seats_label: string;
  fill: number;
  price_label: string;
  image: string | null;
  color: string | null;
  is_example: boolean;
};

type PartnerRow = {
  id: number;
  category: string;
  x: number;
  y: number;
  name: string;
  area: string;
  description: string;
  capacity: number;
  private_room: boolean;
};

/** Published events from Supabase; falls back to the local copy if Supabase is unreachable. */
export async function getEvents(): Promise<KinEvent[]> {
  const { data, error } = await supabase
    .from("events")
    .select("id, categories, date_label, label, title, meta, seats_label, fill, price_label, image, color, is_example")
    .order("sort", { ascending: true });

  if (error || !data) {
    console.error("Supabase events:", error?.message);
    return fallbackEvents;
  }

  return (data as EventRow[]).map((r) => ({
    id: r.id,
    categories: r.categories as EventCategory[],
    date: r.date_label,
    label: r.label,
    title: r.title,
    meta: r.meta,
    seats: r.seats_label,
    fill: r.fill,
    price: r.price_label,
    image: r.image ?? undefined,
    color: r.color ?? undefined,
    example: r.is_example,
  }));
}

/** Published partners from Supabase; falls back to the local copy if Supabase is unreachable. */
export async function getPartners(): Promise<Partner[]> {
  const { data, error } = await supabase
    .from("partners")
    .select("id, category, x, y, name, area, description, capacity, private_room")
    .order("sort", { ascending: true });

  if (error || !data || data.length === 0) {
    if (error) console.error("Supabase partners:", error.message);
    return fallbackPartners;
  }

  return (data as PartnerRow[]).map((r) => ({
    category: r.category as PartnerCategory,
    x: Number(r.x),
    y: Number(r.y),
    name: r.name,
    area: r.area,
    description: r.description,
    capacity: r.capacity,
    privateRoom: r.private_room,
  }));
}
