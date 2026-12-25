"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { HelloScene } from "./DevScenes";
import { projects } from "./projects";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const EMAIL = "kuralarasan1905@gmail.com";
const WHATSAPP = "https://wa.me/916379721402";
const reasons = ["New software for my business", "Improve software we already have", "A full-time role", "Something else"];

type Status = { state: "idle" | "sending" | "sent" } | { state: "failed"; mailto: string };

const field = "mt-2 h-12 border-input bg-white text-base";

/** Starts the message for visitors who came from a project: /?about=<slug>#contact */
function StartMessage({ onProject }: { onProject: (text: string) => void }) {
  const about = useSearchParams().get("about");
  const project = projects.find((p) => p.slug === about);
  useEffect(() => {
    if (project) onProject(`I need something like ${project.name}. `);
  }, [project, onProject]);
  return null;
}

export default function ContactSection() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const message = useRef<HTMLTextAreaElement>(null);
  const started = useRef("");
  const startWith = useCallback((text: string) => {
    // Never replaces words the visitor typed.
    if (!message.current || message.current.value !== started.current) return;
    message.current.value = started.current = text;
  }, []);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus({ state: "sending" });
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `${data.reason}: ${data.name}`, _replyto: data.email, _template: "table" }),
        signal: AbortSignal.timeout(20_000),
      });
      // It can answer 200 and still refuse, so only its own "success" counts.
      const answer = await response.json();
      if (response.ok && String(answer.success) === "true") return setStatus({ state: "sent" });
    } catch {
      // No connection, too slow, or an answer that is not JSON: handled the same way below.
    }
    // The form keeps what they typed, and the link carries it into their own email app.
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`${data.reason}: ${data.name}`)}&body=${encodeURIComponent(data.message)}`;
    setStatus({ state: "failed", mailto });
  };

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div>
          <h2 className="text-4xl leading-[1.05] lg:text-6xl">Tell me what slows your business down</h2>
          <p className="mt-6 max-w-md text-lg text-pretty">
            A few lines are enough. I will reply with questions, and tell you honestly if I am not the right person for it.
          </p>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-block text-xl font-semibold text-primary underline underline-offset-4">
            {EMAIL}
          </a>
          <p className="mt-2">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xl font-semibold text-primary underline underline-offset-4"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              WhatsApp +91 63797 21402
            </a>
          </p>
          <p className="mt-4 text-muted-foreground">Chennai, Tamil Nadu, India</p>
          <HelloScene sent={status.state === "sent"} />
        </div>

        <div aria-live="polite">
          {status.state === "sent" ? (
            <div className="rounded-lg bg-background p-8">
              <h3 className="text-3xl">Message sent</h3>
              <p className="mt-3 text-lg text-pretty">Thank you. I will read it and reply to the email address you gave.</p>
              <Button variant="outline" className="mt-6 border-foreground bg-transparent" onClick={() => setStatus({ state: "idle" })}>
                Write another message
              </Button>
            </div>
          ) : (
            <form onSubmit={send} className="space-y-5">
              <Suspense fallback={null}>
                <StartMessage onProject={startWith} />
              </Suspense>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="font-medium">
                    Your name
                  </label>
                  <Input id="name" name="name" required maxLength={100} autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className="font-medium">
                    Your email
                  </label>
                  <Input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="reason" className="font-medium">
                  What do you need?
                </label>
                <select id="reason" name="reason" className={`${field} block w-full rounded-md border px-3`}>
                  {reasons.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="font-medium">
                  About the work
                </label>
                <Textarea ref={message} id="message" name="message" required maxLength={5000} className={`${field} min-h-36`} />
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="_honey">Leave this empty</label>
                <input id="_honey" name="_honey" tabIndex={-1} autoComplete="off" />
              </div>
              {status.state === "failed" && (
                <p className="rounded-lg bg-[#fbe9e3] p-4 text-[#7a2a12]">
                  Your message was not sent. What you wrote is still here. You can try again, or{" "}
                  <a href={status.mailto} className="font-semibold underline underline-offset-4">
                    send it from your own email
                  </a>
                  .
                </p>
              )}
              <Button type="submit" size="lg" className="h-12 px-7 text-base" disabled={status.state === "sending"}>
                {status.state === "sending" ? "Sending" : "Send message"}
              </Button>
              <p className="text-muted-foreground text-pretty">
                Your details are used only to reply to you. The message is delivered by a form service called FormSubmit.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
