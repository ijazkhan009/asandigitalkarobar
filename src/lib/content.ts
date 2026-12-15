import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon_url: string | null;
};

export type Testimonial = {
  id: string;
  client_name: string;
  client_title: string | null;
  company: string | null;
  message: string;
  rating: number | null;
  avatar_url: string | null;
};

export type ClientProject = {
  id: string;
  name: string;
  logo_url: string | null;
  project_type: string | null;
  details: string | null;
  project_link: string | null;
};

const isConfigured = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

export async function getServices(limit?: number): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  if (!isConfigured()) return [];
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from("services")
      .select("id, title, description, icon_url")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (limit) query = query.limit(limit);
    const { data, error } = await query;
    return error || !data ? [] : data;
  } catch {
    return [];
  }
}

export async function getTestimonials(limit?: number): Promise<Testimonial[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("testimonials");

  if (!isConfigured()) return [];
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from("testimonials")
      .select("id, client_name, client_title, company, message, rating, avatar_url")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (limit) query = query.limit(limit);
    const { data, error } = await query;
    return error || !data ? [] : data;
  } catch {
    return [];
  }
}

export async function getClients(limit?: number): Promise<ClientProject[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("clients");

  if (!isConfigured()) return [];
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from("clients")
      .select("id, name, logo_url, project_type, details, project_link")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (limit) query = query.limit(limit);
    const { data, error } = await query;
    return error || !data ? [] : data;
  } catch {
    return [];
  }
}
