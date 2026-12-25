import { EMAIL, limits, reasons } from "@/components/contact";

/** Best effort: each server instance keeps its own count. */
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= MAX) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  const read = (key: string) => (typeof data?.[key] === "string" ? data[key].trim() : "");
  const name = read("name").replace(/\s+/g, " ");
  const email = read("email");
  const reason = read("reason");
  const message = read("message");

  // People never see this field, so only a bot fills it in. Let it think it worked.
  if (read("website")) return reply(200);

  if (!name || name.length > limits.name) return reply(400, "Please enter your name.");
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || email.length > limits.email)
    return reply(400, "Please check your email address.");
  if (!message || message.length > limits.message) return reply(400, "Please write a message of up to 5,000 characters.");
  if (!reasons.includes(reason)) return reply(400, "Please choose what you need.");

  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"))
    return reply(429, "That is a lot of messages in a short time. Please wait ten minutes.");

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return reply(503, "Your message was not sent.");
  }

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [EMAIL],
        reply_to: email,
        subject: `${reason}: ${name}`,
        text: `${message}\n\n---\nName: ${name}\nEmail: ${email}\nNeeds: ${reason}\nSent from your portfolio contact form. Press Reply to answer them.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (sent.ok) return reply(200);
    console.error("Contact form: Resend answered", sent.status);
  } catch (error) {
    console.error("Contact form: could not reach Resend", error instanceof Error ? error.name : "");
  }
  return reply(502, "Your message was not sent.");
}
