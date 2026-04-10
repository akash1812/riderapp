import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../../src/store/authStore';
import { useDeliveryStore } from '../../../src/store/deliveryStore';

export default function ProfileScreen() {
  const { rider, logout } = useAuthStore();
  const { deliveries } = useDeliveryStore();

  const total = deliveries.length;
  const done = deliveries.filter((d) => d.status === 'delivered').length;
  const rate = total > 0 ? Math.round((done / total) * 100) : 0;

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-10 rounded-b-3xl">
        <Text className="text-white text-xl font-bold mb-5">Profile</Text>
        <View className="flex-row items-center gap-4">
          <View className="w-16 h-16 rounded-full bg-gold items-center justify-center">
            <Text className="text-white text-2xl font-bold">
              {rider?.avatarInitials}
            </Text>
          </View>
          <View>
            <Text className="text-white font-bold text-lg">
              {rider?.name}
            </Text>
            <Text className="text-blue-300 text-sm">+91 {rider?.phone}</Text>
            <Text className="text-blue-400 text-xs">
              Rider ID: {rider?.id}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* Shift */}
        <View className="mx-4 mt-4 bg-white rounded-2xl p-4 border border-gray-100">
          <Text className="text-navy font-bold mb-3">Today's Shift</Text>
          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1 bg-delivered py-3 rounded-xl items-center flex-row justify-center gap-2">
              <Ionicons name="log-in-outline" size={17} color="white" />
              <Text className="text-white font-bold text-sm">Check In</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-100 py-3 rounded-xl items-center flex-row justify-center gap-2">
              <Ionicons name="log-out-outline" size={17} color="#607D8B" />
              <Text className="text-slate font-semibold text-sm">
                Check Out
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats summary */}
        <View className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-gray-100">
          <Text className="text-navy font-bold mb-3">Today's Summary</Text>
          <View className="flex-row justify-between">
            {[
              { label: 'Assigned', value: total, color: 'text-navy' },
              { label: 'Delivered', value: done, color: 'text-green-700' },
              { label: 'Success', value: `${rate}%`, color: 'text-gold' },
            ].map((s) => (
              <View key={s.label} className="items-center">
                <Text className={`text-2xl font-bold ${s.color}`}>
                  {s.value}
                </Text>
                <Text className="text-slate text-xs mt-0.5">{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu items */}
        <View className="mx-4 mt-3 bg-white rounded-2xl border border-gray-100">
          {[
            {
              label: 'Performance & Metrics',
              icon: 'bar-chart-outline' as const,
              onPress: () =>
                router.push('/(tabs)/profile/performance' as any),
            },
            {
              label: 'Notifications',
              icon: 'notifications-outline' as const,
              onPress: () =>
                router.push('/(tabs)/notifications' as any),
            },
            {
              label: `Hub: ${rider?.hubName}`,
              icon: 'business-outline' as const,
              onPress: () => {},
            },
            {
              label: `Route: ${rider?.routeName}`,
              icon: 'map-outline' as const,
              onPress: () => {},
            },
          ].map((item, i, arr) => (
            <TouchableOpacity
              key={item.label}
              onPress={item.onPress}
              className={`flex-row items-center px-4 py-4 gap-3 ${
                i < arr.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <Ionicons name={item.icon} size={20} color="#0F2D5E" />
              <Text className="text-navy flex-1 text-sm font-medium">
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={16} color="#B0BEC5" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleLogout}
          className="mx-4 mt-3 bg-red-50 border border-red-100 rounded-2xl py-4 items-center"
        >
          <Text className="text-failed font-bold">Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}