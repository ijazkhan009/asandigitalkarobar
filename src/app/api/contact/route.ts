import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendWhatsAppNotification } from "@/lib/notify";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

function validate(payload: ContactPayload) {
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2) return { error: "Please enter your name." };
  if (!EMAIL_PATTERN.test(email)) return { error: "Please enter a valid email address." };
  if (message.length < 10) {
    return { error: "Please enter a message of at least 10 characters." };
  }

  return { data: { name, email, phone: phone || null, message } };
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const result = validate(payload);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("contact_messages").insert(result.data);
    if (error) {
      console.error("contact_messages insert failed:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }
  } catch (err) {
    console.error("contact API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  const notifyMessage = [
    "New website contact message:",
    `Name: ${result.data.name}`,
    `Email: ${result.data.email}`,
    result.data.phone ? `Phone: ${result.data.phone}` : null,
    `Message: ${result.data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  // Don't let a WhatsApp delivery failure affect the contact form's success.
  await sendWhatsAppNotification(notifyMessage);

  return NextResponse.json({ ok: true }, { status: 201 });
}
