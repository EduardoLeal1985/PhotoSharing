import { Stack, Link } from "expo-router";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";

import { AuthProvider } from "@/providers/AuthProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "../../global.css";
import { Ionicons } from "@expo/vector-icons";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Stack>
            <Stack.Screen
              name="index"
              options={{
                title: "Events",
                headerLargeTitle: true,
                // headerTransparent: true, // only works in iOS, in Android it will be ignored
              }}
            />
            <Stack.Screen
              name="events/[id]/index"
              options={{
                title: "Event Details",
                headerBackButtonDisplayMode: "minimal",
                // headerTransparent: true,
                headerBlurEffect: "dark",
                headerLargeTitle: true,
              }}
            />
            <Stack.Screen
              name="events/[id]/camera"
              options={{
                title: "Camera",
                headerBackButtonDisplayMode: "minimal",
                headerTransparent: true,
                headerBlurEffect: "dark",
                // headerRight: () => (
                //   <Link href="/" className="mr-4 ml-4">
                //     <Ionicons name="share-outline" size={24} color="white" />
                //   </Link>
                // ),
              }}
            />
            <Stack.Screen
              name="events/create"
              options={{
                title: "Create Event",
                presentation: "modal",
              }}
            />
            <Stack.Screen
              name="events/[id]/share"
              options={{
                title: "Share Event",
                presentation: "modal",
              }}
            />
            <Stack.Screen
              name="events/[id]/join"
              options={{
                title: "Join Event",
                presentation: "modal",
              }}
            />
          </Stack>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
