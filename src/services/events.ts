import { supabase } from "@/lib/supabase";
import { TablesInsert } from "@/types/database.types";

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

export async function createEvent(newEvent: TablesInsert<"events">) {
  const { data } = await supabase
    .from("events")
    .insert(newEvent)
    .select("*")
    .single()
    .throwOnError();

  return data;
}
