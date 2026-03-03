import { Ionicons } from "@expo/vector-icons";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { useState, useRef, use } from "react";
import { uploadToCloudinary } from "@/lib/cloudinary";
import {
  ActivityIndicator,
  Button,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { beginAsyncEvent } from "react-native/Libraries/Performance/Systrace";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertAsset } from "@/services/assets";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useAuth } from "@/providers/AuthProvider";

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const queryClient = useQueryClient();
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();

  const insertAssetMutation = useMutation({
    mutationFn: (assetId: string) =>
      insertAsset({
        event_id: id,
        user_id: user?.id,
        asset_id: assetId,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events", id] });
      router.back();
    },
  });

  const camera = useRef<CameraView>(null);

  if (!permission) {
    // Camera permissions are still loading.
    return <ActivityIndicator />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function takePicture() {
    console.log("Taking picture...");
    const photo = await camera.current?.takePictureAsync();
    if (!photo?.uri) return;
    const cloudinaryResponse = await uploadToCloudinary(photo.uri);
    insertAssetMutation.mutate(cloudinaryResponse.public_id);
  }

  return (
    <View style={styles.container}>
      <CameraView ref={camera} style={styles.camera} facing={facing}>
        <View className="absolute bottom-0 bg-neutral-900/20 w-full p-4">
          <Ionicons
            name="camera-reverse"
            size={24}
            color="white"
            onPress={toggleCameraFacing}
          />
        </View>
      </CameraView>

      {/* FOOTER */}
      <SafeAreaView
        edges={["bottom"]}
        className="flex-row bg-transparent w-full p-4 justify-center items-center"
      >
        <Pressable
          className="bg-white rounded-full p-2 w-20 h-20"
          onPress={takePicture}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
