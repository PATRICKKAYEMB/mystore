import { useEffect } from 'react';
import { Stack } from 'expo-router';
import "../global.css";
import { runMigrations } from '../service/migrations';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout() {

  useEffect(() => {
    runMigrations()
      .then(() => console.log("✅ DB prête"))
      .catch(err => console.error("❌ DB error:", err));
  }, []);

  return (
     <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(drawer)" />
      </Stack>
    </QueryClientProvider>
  );
}