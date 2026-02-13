import { Link } from "expo-router";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../providers/AuthProvider";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  console.log("User:", user);
  console.log("Is Authenticated:", isAuthenticated);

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
