"use client";

import { useState } from "react";
import type { SiteSettings } from "@/types/property";

// Minimal inline icons — no library needed.
function IconPhone() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function IconChat() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function ContactForm({
  settings,
  propertyName,
}: {
  settings: SiteSettings | null;
  propertyName?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", accessKey);
    formData.append("subject", "New inquiry — Addis Bet Properties");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      setStatus(result.success ? "sent" : "error");
      if (result.success) (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-12 md:gap-16">
        {/* LEFT — text + contact details + trust bullets */}
        <div className="flex flex-col">
          <p className="eyebrow mb-2">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Let&apos;s Talk Property
          </h2>
          <p className="text-navy-light mb-8 max-w-sm">
            Questions about a listing, or want to schedule a viewing? Send us a
            message and we&apos;ll get back to you shortly.
          </p>

          {/* Divider */}
          <div className="border-t border-line mb-8" />

          {/* Direct contact details */}
          <div className="space-y-4 mb-8">
            {settings?.phone && (
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-3 text-navy hover:text-gold transition-colors group"
              >
                <span className="w-9 h-9 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-white transition-colors">
                  <IconPhone />
                </span>
                <span className="text-sm">{settings.phone}</span>
              </a>
            )}

            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 text-navy hover:text-gold transition-colors group"
              >
                <span className="w-9 h-9 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-white transition-colors">
                  <IconMail />
                </span>
                <span className="text-sm">{settings.email}</span>
              </a>
            )}

            {settings?.whatsapp && (
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-navy hover:text-gold transition-colors group"
              >
                <span className="w-9 h-9 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-white transition-colors">
                  <IconChat />
                </span>
                <span className="text-sm">Chat on WhatsApp</span>
              </a>
            )}

            {!settings?.phone && !settings?.email && !settings?.whatsapp && (
              <p className="text-sm text-navy-light">
                Contact details coming soon.
              </p>
            )}
          </div>

          {/* Trust bullets */}
          <div className="border-t border-line pt-8 mt-auto">
            <p className="eyebrow mb-4">Why contact us</p>
            <ul className="space-y-3 text-sm text-navy-light">
              <li className="flex items-start gap-3">
                <span className="text-gold mt-0.5 shrink-0">
                  <IconCheck />
                </span>
                <span>Response within 24 hours</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-0.5 shrink-0">
                  <IconCheck />
                </span>
                <span>Personalized property recommendations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-0.5 shrink-0">
                  <IconCheck />
                </span>
                <span>Schedule a viewing at your convenience</span>
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT — form */}
        <form
          onSubmit={handleSubmit}
          className="bg-cream border border-line rounded-card shadow-soft p-6 md:p-8 space-y-4 self-start"
        >
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </div>
          </div>
          <div>
            <label
              className="block text-sm font-medium mb-1"
              htmlFor="property"
            >
              Property
            </label>
            <input
              id="property"
              name="property"
              defaultValue={propertyName ?? ""}
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary w-full"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "sent" && (
            <p className="text-sm text-green-700">
              Thanks — we&apos;ll be in touch shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600">
              Something went wrong. Please try again or reach out directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
