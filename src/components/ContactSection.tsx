"use client";

import { toast } from "sonner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const EMAIL = "kuralarasan1905@gmail.com";
const reasons = ["New software for my business", "Improve software we already have", "A full-time role", "Something else"];
const field = "mt-2 h-12 border-input bg-white text-base";

export default function ContactSection() {
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${data.get("reason")} (${data.get("name")})`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    // The visitor still has to press send, and may have no email app at all.
    toast.info("Your email app should open now. Press send there to reach me.", {
      description: `Nothing opened? Write to ${EMAIL}`,
      duration: 10000,
    });
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div>
          <h2 className="text-4xl leading-[1.05] lg:text-6xl">Tell me what slows your business down</h2>
          <p className="mt-6 max-w-md text-lg text-pretty">
            A few lines are enough. I will reply with questions, and tell you honestly if I am not the right person for it.
          </p>
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-block text-xl font-semibold text-primary underline underline-offset-4">
            {EMAIL}
          </a>
          <p className="mt-2 text-muted-foreground">Chennai, Tamil Nadu, India</p>
        </div>
        <form onSubmit={send} className="space-y-5">
          <div>
            <label htmlFor="name" className="font-medium">
              Your name
            </label>
            <Input id="name" name="name" required autoComplete="name" className={field} />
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
            <Textarea id="message" name="message" required className={`${field} min-h-36`} />
          </div>
          <Button type="submit" size="lg" className="h-12 px-7 text-base">
            Write the email
          </Button>
          <p className="text-muted-foreground">This opens your email app with the message ready to send.</p>
        </form>
      </div>
    </section>
  );
}
