"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { createAdminUser, deleteAdminUser } from "@/app/admin/settings/actions";
import type { AdminUserSummary } from "@/app/admin/settings/actions";

function formatDate(iso: string | null) {
  if (!iso) return "Never";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function PasswordSection({ currentUserEmail }: { currentUserEmail: string }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation don't match.");
      return;
    }

    setSaving(true);
    const supabase = createClient();

    if (currentPassword) {
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: currentUserEmail,
        password: currentPassword,
      });
      if (verifyError) {
        setSaving(false);
        setError("Current password is incorrect.");
        return;
      }
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });
    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccess(true);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <div className="bg-cream border border-line rounded-card p-6">
      <h2 className="text-lg font-medium mb-1">Change password</h2>
      <p className="text-sm text-navy-light mb-5">
        Signed in as {currentUserEmail || "—"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2">
            {error}
          </p>
        )}
        {success && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-btn px-3 py-2">
            Password updated.
          </p>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">
            Current password{" "}
            <span className="text-navy-light font-normal">(optional)</span>
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
            autoComplete="current-password"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              New password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
              autoComplete="new-password"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm new password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
              autoComplete="new-password"
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Updating..." : "Update password"}
        </button>
      </form>
    </div>
  );
}

function CreateAdminSection() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setSaving(true);

    const formData = new FormData();
    formData.set("email", email);
    formData.set("password", password);

    const result = await createAdminUser(formData);
    setSaving(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setSuccess(true);
    setEmail("");
    setPassword("");
    router.refresh();
  }

  return (
    <div className="bg-cream border border-line rounded-card p-6">
      <h2 className="text-lg font-medium mb-1">Add admin</h2>
      <p className="text-sm text-navy-light mb-5">
        Creates a pre-verified account — no confirmation email required.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2">
            {error}
          </p>
        )}
        {success && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-btn px-3 py-2">
            Admin account created.
          </p>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
              autoComplete="off"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-line rounded-btn px-3 py-2 text-sm focus:outline-none focus:border-gold"
              autoComplete="new-password"
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Creating..." : "Create admin"}
        </button>
      </form>
    </div>
  );
}

function AdminUsersList({
  users,
  currentUserId,
}: {
  users: AdminUserSummary[];
  currentUserId: string;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete(u: AdminUserSummary) {
    const confirmed = window.confirm(`Remove admin access for ${u.email}?`);
    if (!confirmed) return;

    setBusyId(u.id);
    setError(null);
    const result = await deleteAdminUser(u.id);
    setBusyId(null);

    if (!result.success) {
      setError(result.error);
      return;
    }
    router.refresh();
  }

  return (
    <div className="bg-cream border border-line rounded-card p-6">
      <h2 className="text-lg font-medium mb-5">Admin users</h2>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-btn px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-navy-light">
              <th className="py-2 pr-4 font-medium">Email</th>
              <th className="py-2 pr-4 font-medium">Created</th>
              <th className="py-2 pr-4 font-medium">Last sign-in</th>
              <th className="py-2 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-line last:border-0">
                <td className="py-3 pr-4">
                  {u.email}
                  {u.id === currentUserId && (
                    <span className="ml-2 text-xs text-navy-light">(you)</span>
                  )}
                </td>
                <td className="py-3 pr-4 text-navy-light">
                  {formatDate(u.created_at)}
                </td>
                <td className="py-3 pr-4 text-navy-light">
                  {formatDate(u.last_sign_in_at)}
                </td>
                <td className="py-3 text-right">
                  <button
                    disabled={busyId === u.id || u.id === currentUserId}
                    onClick={() => handleDelete(u)}
                    className="text-red-600 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SettingsForm({
  currentUserId,
  currentUserEmail,
  users,
}: {
  currentUserId: string;
  currentUserEmail: string;
  users: AdminUserSummary[];
}) {
  return (
    <div className="space-y-6">
      <PasswordSection currentUserEmail={currentUserEmail} />
      <CreateAdminSection />
      <AdminUsersList users={users} currentUserId={currentUserId} />
    </div>
  );
}
