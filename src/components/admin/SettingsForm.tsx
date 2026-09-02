"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { SiteSettings } from "@/types/property";

type FormState = {
  phone: string;
  email: string;
  whatsapp: string;
  facebook_url: string;
  twitter_url: string;
  linkedin_url: string;
  instagram_url: string;
};

function toFormState(s: SiteSettings | null): FormState {
  return {
    phone: s?.phone ?? "",
    email: s?.email ?? "",
    whatsapp: s?.whatsapp ?? "",
    facebook_url: s?.facebook_url ?? "",
    twitter_url: s?.twitter_url ?? "",
    linkedin_url: s?.linkedin_url ?? "",
    instagram_url: s?.instagram_url ?? "",
  };
}

const fields: [keyof FormState, string][] = [
  ["phone", "Phone"],
  ["email", "Email"],
  ["whatsapp", "WhatsApp (with country code)"],
  ["facebook_url", "Facebook URL"],
  ["twitter_url", "Twitter / X URL"],
  ["linkedin_url", "LinkedIn URL"],
  ["instagram_url", "Instagram URL"],
];

export function SettingsForm({ settings }: { settings: SiteSettings | null }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(toFormState(settings));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setSaving(true);

    const supabase = createClient();
    const { error: updateError } = await supabase
      .from("site_settings")
      .update(form)
      .eq("id", 1);

    setSaving(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSaved(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2">
          {error}
        </p>
      )}
      {saved && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-btn px-3 py-2">
          Settings saved.
        </p>
      )}

      {fields.map(([key, label]) => (
        <div key={key}>
          <label className="block text-sm font-medium mb-1">{label}</label>
          <input
            value={form[key]}
            onChange={(e) =>
              setForm((f) => ({ ...f, [key]: e.target.value }))
            }
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
      ))}

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
