import {
  View,
  Text,
  useWindowDimensions,
  ActivityIndicator,
  Pressable,
  FlatList,
} from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchEventById } from "@/services/events";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AssetItem from "@/components/AssetItem";

export default function EventDetails() {
  const { width } = useWindowDimensions();
  const { id } = useLocalSearchParams();

  const {
    data: event,
    isLoading,
    error,
    isRefetching,
    refetch,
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
    <View className="flex-1 mt-10">
      <Stack.Screen
        options={{
          title: event.name,
          headerRight: () => (
            <Link href={`/events/${id}/share`} asChild>
              <Ionicons
                name="share-outline"
                size={24}
                color="white"
                className="mr-2 ml-2 p-1 rounded"
              />
            </Link>
          ),
        }}
      />
      <View className="w-full">
        <Text className="text-white text-center p-2">
          {event.assets.length} itens encontrados
        </Text>
        <FlatList
          data={event.assets}
          numColumns={2}
          contentContainerClassName="gap-1 p-4"
          columnWrapperClassName="gap-1"
          renderItem={({ item }) => <AssetItem asset={item} />}
          contentInsetAdjustmentBehavior="automatic"
          refreshing={isRefetching}
          onRefresh={refetch}
        />
      </View>

      <Link href={`/events/${id}/camera`} asChild>
        <Pressable className="absolute bottom-12 right-4 flex-row items-center justify-center bg-white p-6 rounded-full">
          <Ionicons name="camera-outline" size={40} color="black" />
        </Pressable>
      </Link>
    </View>
  );
}
