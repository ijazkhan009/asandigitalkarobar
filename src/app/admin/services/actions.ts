"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";

function refresh() {
  revalidatePath("/admin/services");
  updateTag("services");
}

export async function createService(formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const iconUrl = String(formData.get("icon_url") ?? "").trim();
  const displayOrder = Number(formData.get("display_order") ?? 0);
  const isActive = formData.get("is_active") === "on";

  if (!title || !description) {
    throw new Error("Title and description are required.");
  }

  const { error } = await supabase.from("services").insert({
    title,
    description,
    icon_url: iconUrl || null,
    display_order: displayOrder,
    is_active: isActive,
  });
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/services");
}

export async function updateService(id: string, formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();

  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const iconUrl = String(formData.get("icon_url") ?? "").trim();
  const displayOrder = Number(formData.get("display_order") ?? 0);
  const isActive = formData.get("is_active") === "on";

  if (!title || !description) {
    throw new Error("Title and description are required.");
  }

  const { error } = await supabase
    .from("services")
    .update({
      title,
      description,
      icon_url: iconUrl || null,
      display_order: displayOrder,
      is_active: isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/services");
}

export async function deleteService(id: string) {
  await requireAdminSession();
  const supabase = await createClient();

  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
}
