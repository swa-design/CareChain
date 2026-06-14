import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { AppProvider } from '@/context/AppContext';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <AppProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        {/* Main App */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Core Health Flows */}
        <Stack.Screen name="voice-check" options={{ presentation: 'modal' }} />
        <Stack.Screen name="body-map" />
        <Stack.Screen name="symptom-analysis" />
        <Stack.Screen name="daily-checkin" />
        <Stack.Screen name="reminder-calls" />
        <Stack.Screen name="doctor-report" />

        {/* Emergency Flow (critical UX) */}
        <Stack.Screen
          name="emergency"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />

        {/* Family / Caregiver */}
        <Stack.Screen name="member-details" />

        {/* Fallback */}
        <Stack.Screen name="+not-found" />
      </Stack>

      <StatusBar style="dark" />
    </AppProvider>
  );
}