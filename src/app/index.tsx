import { Link } from "expo-router";
import { View, Text } from "react-native";
import { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { supabase } from "../lib/supabase";

export default function Home() {
  useEffect(() => {
    supabase
      .from("events")
      .select("*")
      .then((response) => {
        console.log("Events:", JSON.stringify(response.data, null, 2));
      });
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-neutral-800">
      <Link href="/camera" className="text-white">
        Open Camera
      </Link>
      <Link href="/event" className="text-white">
        Event Details
      </Link>
      <Ionicons name="add" size={30} color="white" />
    </View>
  );
}
