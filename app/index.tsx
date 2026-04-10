import { Redirect } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../src/store/authStore';

export default function Index() {
  const { isLoggedIn, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-navy">
        <ActivityIndicator color="#E8A020" size="large" />
      </View>
    );
  }

  return <Redirect href={isLoggedIn ? '/(tabs)' : '/(auth)/login'} />;
}