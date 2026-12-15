"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";

function refresh() {
  revalidatePath("/admin/clients");
  updateTag("clients");
}

function parseClientFields(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const logoUrl = String(formData.get("logo_url") ?? "").trim();
  const projectType = String(formData.get("project_type") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();
  const projectLink = String(formData.get("project_link") ?? "").trim();
  const displayOrder = Number(formData.get("display_order") ?? 0);
  const isActive = formData.get("is_active") === "on";

  if (!name) {
    throw new Error("Client name is required.");
  }

  return {
    name,
    logo_url: logoUrl || null,
    project_type: projectType || null,
    details: details || null,
    project_link: projectLink || null,
    display_order: displayOrder,
    is_active: isActive,
  };
}

export async function createClientProject(formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();

  const fields = parseClientFields(formData);
  const { error } = await supabase.from("clients").insert(fields);
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/clients");
}

export async function updateClientProject(id: string, formData: FormData) {
  await requireAdminSession();
  const supabase = await createClient();

  const fields = parseClientFields(formData);
  const { error } = await supabase.from("clients").update(fields).eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
  redirect("/admin/clients");
}

export async function deleteClientProject(id: string) {
  await requireAdminSession();
  const supabase = await createClient();

  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
}
