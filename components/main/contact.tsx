"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import CustomButton from "@/components/ui/custom-button";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

type Status = "idle" | "sending" | "success" | "error";

const inputClasses =
  "w-full rounded-2xl bg-card border border-border px-5 py-4 text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30";

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      setError("Email service is not configured yet. Add your EmailJS keys to .env.local.");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="section common-padding w-full max-w-7xl mx-auto">
      <div className="section-header">
        <div className="flex flex-col gap-2">
          <div className="header-label">Contact</div>
          <h2 className="font-black max-w-3xl leading-[1.05] tracking-tight text-foreground text-[1.5rem] md:text-[1.875rem] lg:text-[2.25rem]">
            Let&rsquo;s build something worth shipping
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
        {/* Left — pitch + details */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <p className="p-xl text-muted-foreground max-w-md">
            Tell us about your project. We reply to every message within one business day.
          </p>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="p-xs uppercase tracking-[0.2em] text-muted-foreground">Email</span>
              <a
                href="mailto:srikarchinthala@gmail.com"
                className="p-base font-medium text-foreground hover:underline underline-offset-4 transition-colors w-fit"
              >
                srikarchinthala@gmail.com
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="p-xs uppercase tracking-[0.2em] text-muted-foreground">Phone</span>
              <a
                href="tel:+918639704424"
                className="p-base font-medium text-foreground hover:underline underline-offset-4 transition-colors w-fit"
              >
                +91 86397 04424
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="p-xs uppercase tracking-[0.2em] text-muted-foreground">Studio</span>
              <span className="p-base font-medium text-foreground">Bhimavaram, IN</span>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="lg:col-span-3 flex flex-col gap-5 rounded-3xl bg-surface/40 border border-border p-6 md:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="user_name" className="p-sm font-medium text-foreground">
                Name
              </label>
              <input
                id="user_name"
                name="user_name"
                type="text"
                required
                placeholder="Jane Doe"
                className={inputClasses}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="user_email" className="p-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                required
                placeholder="jane@company.com"
                className={inputClasses}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="subject" className="p-sm font-medium text-foreground">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Project enquiry"
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="p-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell us what you're building…"
              className={`${inputClasses} resize-none`}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CustomButton
              type="submit"
              disabled={status === "sending"}
              className="self-start disabled:opacity-60 disabled:pointer-events-none"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </CustomButton>

            {status === "success" && (
              <p className="p-sm text-foreground font-bold" role="status">
                Thanks — your message is on its way.
              </p>
            )}
            {status === "error" && (
              <p className="p-sm text-destructive font-medium" role="alert">
                {error}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
