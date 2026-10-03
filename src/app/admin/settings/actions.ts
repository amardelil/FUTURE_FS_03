"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export type AdminUserSummary = {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string | null;
};

type ActionResult = { success: true } | { success: false; error: string };

/**
 * Confirms the caller has an active Supabase session before any action
 * touches the service-role client. Middleware already gates /admin/*,
 * but Server Actions are their own POST endpoints, so this is a second,
 * independent check rather than relying on middleware alone.
 */
async function requireAuthenticatedUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Not authenticated.");
  }
  return user;
}

export async function createAdminUser(
  formData: FormData,
): Promise<ActionResult> {
  await requireAuthenticatedUser();

  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { success: false, error: "Email and password are required." };
  }
  if (password.length < 6) {
    return {
      success: false,
      error: "Password must be at least 6 characters.",
    };
  }

  const adminClient = createAdminClient();
  const { error } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // skip the confirmation email — admin-created accounts are pre-verified
  });

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/settings");
  return { success: true };
}

export async function listAdminUsers(): Promise<AdminUserSummary[]> {
  await requireAuthenticatedUser();

  const adminClient = createAdminClient();
  const { data, error } = await adminClient.auth.admin.listUsers();

  if (error) throw new Error(error.message);

  return data.users
    .map((u) => ({
      id: u.id,
      email: u.email ?? "(no email)",
      created_at: u.created_at,
      last_sign_in_at: u.last_sign_in_at ?? null,
    }))
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
}

export async function deleteAdminUser(userId: string): Promise<ActionResult> {
  const currentUser = await requireAuthenticatedUser();

  if (currentUser.id === userId) {
    return {
      success: false,
      error: "You can't delete the account you're currently signed in as.",
    };
  }

  const adminClient = createAdminClient();
  const { error } = await adminClient.auth.admin.deleteUser(userId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/settings");
  return { success: true };
}
