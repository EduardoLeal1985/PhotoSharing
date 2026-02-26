import { Link } from "expo-router";
import { View, Text, ActivityIndicator, FlatList } from "react-native";
import { useAuth } from "../providers/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../services/events";
import EventListItem from "../components/EventListItem";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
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
    />
  );
}
