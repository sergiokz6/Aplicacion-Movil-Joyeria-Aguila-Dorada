// app/(tabs)/_layout.jsx
import { Stack } from 'expo-router';
// Este layout simplemente renderiza las pantallas de la app.
// El layout raíz ya se encarga de la protección.
export default function AppLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}