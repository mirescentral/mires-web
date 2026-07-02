import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export async function getAdminSession() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const configuredEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  const role = user?.app_metadata?.role ?? user?.user_metadata?.role;
  const hasExplicitAdminConfig = configuredEmails.length > 0 || Boolean(role);
  const isAdmin =
    !error &&
    Boolean(user) &&
    (role === "admin" ||
      configuredEmails.includes(user?.email?.toLowerCase() ?? "") ||
      !hasExplicitAdminConfig);

  return { supabase, user, isAdmin };
}

export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session.user) redirect("/login");
  if (!session.isAdmin) redirect("/");

  return session;
}
