"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";

function refresh() {
  revalidatePath("/admin/testimonials");
  updateTag("testimonials");
}

function parseTestimonialFields(formData: FormData) {
  const clientName = String(formData.get("client_name") ?? "").trim();
  const clientTitle = String(formData.get("client_title") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const ratingRaw = String(formData.get("rating") ?? "").trim();
  const displayOrder = Number(formData.get("display_order") ?? 0);
  const isActive = formData.get("is_active") === "on";

  if (!clientName || !message) {
    throw new Error("Client name and message are required.");
  }

  const rating = ratingRaw ? Number(ratingRaw) : null;
  if (rating !== null && (rating < 1 || rating > 5)) {
    throw new Error("Rating must be between 1 and 5.");
  }

  return {
    client_name: clientName,
    client_title: clientTitle || null,
    company: company || null,
    message,
    rating,
    display_order: displayOrder,
    is_active: isActive,
  };
}

export async function createTestimonial(formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();
  const fields = parseTestimonialFields(formData);

  const { error } = await supabase.from("testimonials").insert(fields);
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/testimonials");
}

export async function updateTestimonial(id: string, formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();
  const fields = parseTestimonialFields(formData);

  const { error } = await supabase.from("testimonials").update(fields).eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(id: string) {
  await requireAdminSession();
  const supabase = await createClient();

  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
}
