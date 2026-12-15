"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/supabase/dal";
import { createClient } from "@/lib/supabase/server";

function refresh() {
  revalidatePath("/admin/messages");
}

export async function markMessageStatus(id: string, status: "new" | "read" | "archived") {
  await requireAdminSession();
  const supabase = await createClient();

  const { error } = await supabase
    .from("contact_messages")
    .update({ status })
    .eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
}

export async function deleteMessage(id: string) {
  await requireAdminSession();
  const supabase = await createClient();

  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) throw new Error(error.message);

  refresh();
}
