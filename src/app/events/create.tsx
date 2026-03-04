import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEvent } from "@/services/events";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "expo-router";

export default function CreateEvent() {
  const [name, setName] = useState("");
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const router = useRouter();

  const createEventMutation = useMutation({
    mutationFn: () => createEvent({ name, owner_id: user?.id }, user!.id),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["events"] });
      setName("");
      router.replace(`/events/${data.id}`); // navigate back to home after creating event
    },
  });

  return (
    <View className="flex-1 p-4 gap-4">
      {/* <Text className="text-white text-lg font-bold">Create Event</Text> */}
      <TextInput
        className="bg-neutral-700 text-white p-5 rounded-lg"
        placeholder="Event Name"
        placeholderTextColor="#999"
        value={name}
        onChangeText={setName}
      />
      <Button
        title="Create Event"
        onPress={() => createEventMutation.mutate()}
      />
    </View>
  );
}
