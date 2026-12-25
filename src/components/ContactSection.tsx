"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:kuralarasan1905@gmail.com?subject=${subject}&body=${body}`;
    // The visitor still has to press send, and may have no email app at all.
    toast.info("Your email app should open now. Press send there to reach me.", {
      description: "Nothing opened? Write to kuralarasan1905@gmail.com",
      duration: 10000,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="bg-foreground py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-10">
        <div>
          <h2 className="text-5xl leading-[0.98] text-balance sm:text-6xl xl:text-7xl">Have something to build?</h2>
          <p className="mt-6 max-w-md text-lg text-white/80 text-pretty">
            Send me the problem. I can take it from the first screen to the database and keep it running.
          </p>
          <a
            href="mailto:kuralarasan1905@gmail.com"
            className="mt-10 block w-fit text-xl font-semibold text-[#ffc531] underline decoration-2 underline-offset-8 sm:text-2xl"
          >
            kuralarasan1905@gmail.com
          </a>
          <a
            href="/resume.pdf"
            download="Kuralarasan_R_Resume.pdf"
            className="mt-6 block w-fit text-xl font-semibold underline decoration-2 underline-offset-8 sm:text-2xl"
          >
            Download CV
          </a>
          <p className="mt-8 text-white/80">Chennai, Tamil Nadu, India</p>
        </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Name
                  </label>
                  <Input
                    className="h-12 rounded-xl border-0 bg-white text-base text-foreground"
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <Input
                    className="h-12 rounded-xl border-0 bg-white text-base text-foreground"
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                >
                  Subject
                </label>
                <Input
                  className="h-12 rounded-xl border-0 bg-white text-base text-foreground"
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <Textarea
                  className="min-h-36 rounded-xl border-0 bg-white text-base text-foreground"
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                />
              </div>

              <Button
                type="submit"
                className="h-14 w-full rounded-full bg-[#ffc531] text-lg text-foreground hover:bg-[#ffd566] group"
              >
                <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                Open in Email App
              </Button>
            </form>
      </div>
    </section>
  );
}
