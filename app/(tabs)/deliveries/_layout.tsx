import { Stack } from 'expo-router';

export default function DeliveriesLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[id]" options={{ presentation: 'card' }} />
      <Stack.Screen name="confirm" options={{ presentation: 'modal' }} />
      <Stack.Screen name="failed" options={{ presentation: 'modal' }} />
    </Stack>
  );
}