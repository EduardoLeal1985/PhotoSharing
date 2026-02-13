import { Stack, Link } from "expo-router";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";

import { AuthProvider } from "../providers/AuthProvider";

import "../../global.css";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <AuthProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{ title: "Events", headerLargeTitle: true }}
          />
          <Stack.Screen
            name="camera"
            options={{
              title: "Camera",
              headerBackButtonDisplayMode: "minimal",
              headerTransparent: true,
              headerBlurEffect: "regular",
              headerRight: () => (
                <Link href="/" className="mr-4 ml-4">
                  <Ionicons name="share-outline" size={24} color="white" />
                </Link>
              ),
            }}
          />
        </Stack>
      </AuthProvider>
    </ThemeProvider>
  );
}
