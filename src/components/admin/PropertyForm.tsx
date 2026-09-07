"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import type { Property, PropertyStatus } from "@/types/property";

type FormState = {
  name: string;
  slug: string;
  description: string;
  price: string;
  currency: string;
  property_type: string;
  status: PropertyStatus;
  bedrooms: string;
  bathrooms: string;
  land_size: string;
  building_size: string;
  parking_spaces: string;
  year_built: string;
  location: string;
  neighborhood_description: string;
  latitude: string;
  longitude: string;
  is_featured: boolean;
  is_published: boolean;
  featured_image_url: string;  // ✅ NEW
  card_image_url: string;      // ✅ NEW
};

function toFormState(p?: Property | null): FormState {
  return {
    name: p?.name ?? "",
    slug: p?.slug ?? "",
    description: p?.description ?? "",
    price: p?.price?.toString() ?? "",
    currency: p?.currency ?? "ETB",
    property_type: p?.property_type ?? "Villa",
    status: p?.status ?? "for-sale",
    bedrooms: p?.bedrooms?.toString() ?? "0",
    bathrooms: p?.bathrooms?.toString() ?? "0",
    land_size: p?.land_size?.toString() ?? "",
    building_size: p?.building_size?.toString() ?? "",
    parking_spaces: p?.parking_spaces?.toString() ?? "",
    year_built: p?.year_built?.toString() ?? "",
    location: p?.location ?? "",
    neighborhood_description: p?.neighborhood_description ?? "",
    latitude: p?.latitude?.toString() ?? "",
    longitude: p?.longitude?.toString() ?? "",
    is_featured: p?.is_featured ?? false,
    is_published: p?.is_published ?? false,
    featured_image_url: p?.featured_image_url ?? "",  // ✅ NEW
    card_image_url: p?.card_image_url ?? "",          // ✅ NEW
  };
}

const numOrNull = (v: string) => (v.trim() === "" ? null : Number(v));

export function PropertyForm({
  property,
}: {
  property?: Property | null;
}) {
  const router = useRouter();
  const isEdit = !!property;
  const [form, setForm] = useState<FormState>(toFormState(property));
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleNameChange(value: string) {
    update("name", value);
    if (!slugTouched) {
      update("slug", slugify(value));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.slug.trim()) {
      setError("Name and slug are required.");
      return;
    }
    if (!form.price || Number(form.price) < 0) {
      setError("Enter a valid price.");
      return;
    }

    setSaving(true);
    const supabase = createClient();

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      currency: form.currency.trim() || "ETB",
      property_type: form.property_type.trim() || "Villa",
      status: form.status,
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      land_size: numOrNull(form.land_size),
      building_size: numOrNull(form.building_size),
      parking_spaces: numOrNull(form.parking_spaces),
      year_built: numOrNull(form.year_built),
      location: form.location.trim(),
      neighborhood_description: form.neighborhood_description.trim() || null,
      latitude: numOrNull(form.latitude),
      longitude: numOrNull(form.longitude),
      is_featured: form.is_featured,
      is_published: form.is_published,
      featured_image_url: form.featured_image_url.trim() || null,  // ✅ NEW
      card_image_url: form.card_image_url.trim() || null,          // ✅ NEW
    };

    if (isEdit && property) {
      const { error: updateError } = await supabase
        .from("properties")
        .update(payload)
        .eq("id", property.id);
      setSaving(false);
      if (updateError) {
        setError(updateError.message);
        return;
      }
      router.refresh();
    } else {
      const { data, error: insertError } = await supabase
        .from("properties")
        .insert(payload)
        .select("id")
        .single();
      setSaving(false);
      if (insertError) {
        setError(insertError.message);
        return;
      }
      router.push(`/admin/properties/${data.id}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2">
          {error}
        </p>
      )}

      {/* Basics */}
      <fieldset className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Slug (URL)</label>
          <input
            value={form.slug}
            onChange={(e) => {
              update("slug", slugify(e.target.value));
              setSlugTouched(true);
            }}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
      </fieldset>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          rows={3}
          className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
        />
      </div>

      {/* Pricing & type */}
      <fieldset className="grid md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Price</label>
          <input
            type="number"
            min="0"
            value={form.price}
            onChange={(e) => update("price", e.target.value)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Currency</label>
          <input
            value={form.currency}
            onChange={(e) => update("currency", e.target.value)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Type</label>
          <input
            value={form.property_type}
            onChange={(e) => update("property_type", e.target.value)}
            placeholder="Villa, Apartment..."
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            value={form.status}
            onChange={(e) => update("status", e.target.value as PropertyStatus)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          >
            <option value="for-sale">For sale</option>
            <option value="for-rent">For rent</option>
            <option value="sold">Sold</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </fieldset>

      {/* Specs */}
      <fieldset className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
        {(
          [
            ["bedrooms", "Bedrooms"],
            ["bathrooms", "Bathrooms"],
            ["land_size", "Land (sqm)"],
            ["building_size", "Building (sqm)"],
            ["parking_spaces", "Parking"],
            ["year_built", "Year built"],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <label className="block text-sm font-medium mb-1">{label}</label>
            <input
              type="number"
              min="0"
              value={form[key]}
              onChange={(e) => update(key, e.target.value)}
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
            />
          </div>
        ))}
      </fieldset>

      {/* Location */}
      <fieldset className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Location (address)
          </label>
          <input
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="Bole, Addis Ababa"
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Neighborhood description
          </label>
          <input
            value={form.neighborhood_description}
            onChange={(e) =>
              update("neighborhood_description", e.target.value)
            }
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Latitude</label>
          <input
            type="number"
            step="any"
            value={form.latitude}
            onChange={(e) => update("latitude", e.target.value)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Longitude</label>
          <input
            type="number"
            step="any"
            value={form.longitude}
            onChange={(e) => update("longitude", e.target.value)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
        </div>
      </fieldset>

      {/* Separate Image Controls */}
      <fieldset className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Featured Property Image URL
          </label>
          <input
            type="text"
            value={form.featured_image_url}
            onChange={(e) => update("featured_image_url", e.target.value)}
            placeholder="https://... or upload via photos"
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
          <p className="text-xs text-navy-light mt-1">
            This image appears in the <strong>Featured Property</strong> section.
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Card Thumbnail Image URL
          </label>
          <input
            type="text"
            value={form.card_image_url}
            onChange={(e) => update("card_image_url", e.target.value)}
            placeholder="https://... or upload via photos"
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
          />
          <p className="text-xs text-navy-light mt-1">
            This image appears on the <strong>Property Card</strong> in the grid.
          </p>
        </div>
      </fieldset>

      {/* Flags */}
      <fieldset className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => update("is_published", e.target.checked)}
          />
          Published (visible on the public site)
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.is_featured}
            onChange={(e) => update("is_featured", e.target.checked)}
          />
          Featured
        </label>
      </fieldset>

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Saving..." : isEdit ? "Save changes" : "Create property"}
      </button>
      {!isEdit && (
        <p className="text-xs text-navy-light">
          After creating, you&apos;ll be able to add photos, floor plan, and
          features on the next screen.
        </p>
      )}
    </form>
  );
}