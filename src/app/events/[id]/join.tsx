import { View, Text, Button } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchEventById } from "@/services/events";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { joinEvent } from "@/services/events";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "expo-router";

export default function Join() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const router = useRouter();

  const { data: event } = useQuery({
    queryKey: ["events", id],
    queryFn: () => fetchEventById(id as string),
  });

  const joinEventMutation = useMutation({
    mutationFn: () => joinEvent(id as string, user?.id as string),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events", id] });
      router.replace(`/events/${id}`);
    },
  });

  return (
    <View className="flex-1 p-4 gap-4 items-center justify-center">
      <Text className="text-neutral-400 text-lg font-bold">
        You are invited to join
      </Text>
      <Text className="text-white text-3xl font-bold">{event?.name}</Text>
      <Button title="Join Event" onPress={() => joinEventMutation.mutate()} />
    </View>
  );
}
