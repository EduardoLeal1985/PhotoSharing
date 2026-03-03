import { supabase } from "@/lib/supabase";

export async function fetchEvents() {
  const { data } = await supabase.from("events").select("*").throwOnError();

  return data;
}

export async function fetchEventById(id: string) {
  const { data } = await supabase
    .from("events")
    .select("*, assets(*)")
    .eq("id", id)
    .single()
    .throwOnError();

  return data;
}
