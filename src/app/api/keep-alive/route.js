import { supabase } from "@/lib/supabase";

// Called daily by Vercel Cron (vercel.json) so the free Supabase project never pauses for inactivity.
export const dynamic = "force-dynamic";

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const { error } = await supabase.from("contact_messages").select("id", { head: true, count: "exact" });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, at: new Date().toISOString() });
}
