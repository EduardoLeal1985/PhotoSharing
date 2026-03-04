import { Link } from "expo-router";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  Pressable,
} from "react-native";
import { useAuth } from "@/providers/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import { getEventsForUser } from "@/services/events";
import EventListItem from "@/components/EventListItem";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["events", user?.id],
    queryFn: () => getEventsForUser(user?.id as string),
  });

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-neutral-800">
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center bg-neutral-800">
        <Text className="text-white">Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <EventListItem event={item} />}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerClassName="gap-4 p-4"
      ListHeaderComponent={() => {
        return (
          <Link href={"/events/create"} asChild>
            <Pressable className="bg-purple-800 flex-row items-center justify-center p-4 rounded-lg">
              <Ionicons name="add-outline" size={24} color="white" />
              <Text className="text-white text-lg font-bold">Create Event</Text>
            </Pressable>
          </Link>
        );
      }}
    />
  );
}
