// CallMeBot (free, unofficial WhatsApp API). Requires the recipient to have
// one-time activated it from their own WhatsApp — see .env.local.example.
export async function sendWhatsAppNotification(
  message: string,
): Promise<{ ok: boolean; error?: string }> {
  const phone = process.env.CALLMEBOT_PHONE;
  const apiKey = process.env.CALLMEBOT_API_KEY;

  if (!phone || !apiKey) {
    console.warn("CallMeBot not configured — skipping WhatsApp notification.");
    return { ok: false, error: "not configured" };
  }

  try {
    const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
      phone,
    )}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url);
    const text = await res.text();
    if (!res.ok) {
      console.error("CallMeBot notification failed:", text);
      return { ok: false, error: text };
    }
    return { ok: true };
  } catch (err) {
    const error = err instanceof Error ? err.message : "Unknown error";
    console.error("CallMeBot notification error:", error);
    return { ok: false, error };
  }
}
