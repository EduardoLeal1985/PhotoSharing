import {
  View,
  Text,
  useWindowDimensions,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchEventById } from "@/services/events";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function EventDetails() {
  const { width } = useWindowDimensions();
  const { id } = useLocalSearchParams();

  const {
    data: event,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["events", id],
    queryFn: () => fetchEventById(id as string),
  });

  if (isLoading) {
    return <ActivityIndicator />;
  }

  if (error) {
    return <Text className="text-white">Error {error.message}</Text>;
  }

  if (!event) {
    return <Text className="text-white">Event not found</Text>;
  }

  return (
    <View className="flex-1 justify-center items-center mt-52">
      <Stack.Screen options={{ title: event.name }} />
      <Link href={`/events/${id}/camera`} asChild>
        <Pressable className="absolute bottom-12 right-4 flex-row items-center justify-center bg-white p-6 rounded-full">
          <Ionicons name="camera-outline" size={40} color="black" />
        </Pressable>
      </Link>
    </View>
  );
}
