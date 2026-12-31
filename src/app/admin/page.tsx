import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminIndexPage() {
  let isAuthed = false;
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.auth.getUser();
    isAuthed = Boolean(data?.user);
  } catch {
    isAuthed = false;
  }
  redirect(isAuthed ? "/admin/dashboard" : "/admin/login");
}
