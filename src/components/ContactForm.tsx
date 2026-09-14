"use client";

import { useState } from "react";
import type { SiteSettings } from "@/types/property";

export function ContactForm({
  settings,
  propertyName,
}: {
  settings: SiteSettings | null;
  propertyName?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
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
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-10">
        <div>
          <p className="eyebrow mb-2">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Let&apos;s Talk Property
          </h2>
          <p className="text-navy-light mb-8 max-w-sm">
            Questions about a listing, or want to schedule a viewing? Send us
            a message and we&apos;ll get back to you shortly.
          </p>

          <div className="space-y-2 text-sm">
            {settings?.phone && (
              <p>
                <span className="text-navy-light">Phone: </span>
                <a href={`tel:${settings.phone}`} className="hover:text-gold">
                  {settings.phone}
                </a>
              </p>
            )}
            {settings?.email && (
              <p>
                <span className="text-navy-light">Email: </span>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-gold"
                >
                  {settings.email}
                </a>
              </p>
            )}
            {settings?.whatsapp && (
              <p>
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-dark"
                >
                  Chat on WhatsApp →
                </a>
              </p>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-cream border border-line rounded-card shadow-soft p-6 md:p-8 space-y-4"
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
            <label className="block text-sm font-medium mb-1" htmlFor="property">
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
