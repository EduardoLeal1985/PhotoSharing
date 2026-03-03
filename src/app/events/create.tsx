import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { useMutation } from "@tanstack/react-query";
import { createEvent } from "@/services/events";
import { useAuth } from "@/providers/AuthProvider";

export default function CreateEvent() {
  const [name, setName] = useState("");
  const { user } = useAuth();

  const createEventMutation = useMutation({
    mutationFn: () => createEvent({ name }),
    onSuccess: () => {
      // Invalidate and refetch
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
