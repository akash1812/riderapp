import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import { useAuthStore } from '../../src/store/authStore';
import { useDeliveryStore } from '../../src/store/deliveryStore';
import { useNotificationStore } from '../../src/store/notificationStore';

function StatCard({
  label,
  value,
  bg,
  valueColor,
}: {
  label: string;
  value: number | string;
  bg: string;
  valueColor: string;
}) {
  return (
    <View className={`flex-1 mx-1 rounded-2xl p-3 ${bg}`}>
      <Text className={`text-2xl font-bold ${valueColor}`}>{value}</Text>
      <Text className={`text-xs mt-0.5 opacity-80 ${valueColor}`}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const rider = useAuthStore((s) => s.rider);
  const { deliveries } = useDeliveryStore();
  const unread = useNotificationStore((s) => s.unreadCount)();

  const total = deliveries.length;
  const done = deliveries.filter((d) => d.status === 'delivered').length;
  const pending = deliveries.filter((d) => d.status === 'pending').length;
  const failed = deliveries.filter((d) => d.status === 'failed').length;
  const progress = total > 0 ? (done / total) * 100 : 0;

  const quickActions = [
    {
      label: 'Deliveries',
      icon: 'cube-outline' as const,
      href: '/(tabs)/deliveries',
      color: 'bg-blue-700',
    },
    {
      label: 'Route Map',
      icon: 'map-outline' as const,
      href: '/(tabs)/route',
      color: 'bg-teal-700',
    },
    {
      label: 'Bottles',
      icon: 'water-outline' as const,
      href: '/(tabs)/bottles',
      color: 'bg-cyan-700',
    },
    {
      label: 'Performance',
      icon: 'bar-chart-outline' as const,
      href: '/(tabs)/profile/performance',
      color: 'bg-purple-700',
    },
  ];

  const nextPending = deliveries
    .filter((d) => d.status === 'pending')
    .slice(0, 3);

  return (
    <SafeAreaView className="flex-1 bg-milk">
      {/* Header */}
      <View className="bg-navy px-5 pt-4 pb-8 rounded-b-3xl">
        <View className="flex-row justify-between items-start mb-4">
          <View>
            <Text className="text-blue-300 text-xs">
              {dayjs().format('dddd, D MMM YYYY')}
            </Text>
            <Text className="text-white text-xl font-bold mt-0.5">
              Hey, {rider?.name.split(' ')[0]} 👋
            </Text>
            <Text className="text-blue-300 text-xs mt-0.5">
              {rider?.routeName}
            </Text>
          </View>
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/notifications' as any)}
              className="relative"
            >
              <Ionicons name="notifications-outline" size={24} color="white" />
              {unread > 0 && (
                <View className="absolute -top-1 -right-1 w-4 h-4 bg-gold rounded-full items-center justify-center">
                  <Text className="text-white text-xs font-bold" style={{ fontSize: 9 }}>
                    {unread}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            <View className="w-10 h-10 rounded-full bg-gold items-center justify-center">
              <Text className="text-white font-bold text-sm">
                {rider?.avatarInitials}
              </Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row">
          <StatCard label="Total" value={total} bg="bg-white/10" valueColor="text-white" />
          <StatCard label="Done" value={done} bg="bg-green-800/70" valueColor="text-white" />
          <StatCard label="Pending" value={pending} bg="bg-orange-700/70" valueColor="text-white" />
          <StatCard label="Failed" value={failed} bg="bg-red-800/70" valueColor="text-white" />
        </View>

        {/* Progress */}
        <View className="mt-4">
          <View className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <View
              className="h-1.5 bg-gold rounded-full"
              style={{ width: `${progress}%` }}
            />
          </View>
          <Text className="text-blue-300 text-xs mt-1.5">
            {Math.round(progress)}% of route complete
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* Quick Actions */}
        <Text className="text-navy font-bold text-base px-5 mt-5 mb-3">
          Quick Actions
        </Text>
        <View className="flex-row flex-wrap px-4 gap-y-3">
          {quickActions.map((a) => (
            <TouchableOpacity
              key={a.label}
              onPress={() => router.push(a.href as any)}
              activeOpacity={0.85}
              className={`${a.color} rounded-2xl p-4 items-center`}
              style={{ width: '47%', marginHorizontal: '1.5%' }}
            >
              <Ionicons name={a.icon} size={26} color="white" />
              <Text className="text-white font-semibold text-sm mt-2">
                {a.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Up Next */}
        {nextPending.length > 0 && (
          <>
            <Text className="text-navy font-bold text-base px-5 mt-5 mb-3">
              Up Next
            </Text>
            {nextPending.map((d) => (
              <TouchableOpacity
                key={d.id}
                onPress={() =>
                  router.push(`/(tabs)/deliveries/${d.id}` as any)
                }
                className="mx-4 mb-2 bg-white rounded-2xl p-4 border border-gray-100"
                activeOpacity={0.85}
              >
                <View className="flex-row justify-between items-center">
                  <View className="flex-1">
                    <Text className="text-navy font-bold">
                      {d.customer.name}
                    </Text>
                    <Text
                      className="text-slate text-xs mt-0.5"
                      numberOfLines={1}
                    >
                      {d.customer.address}
                    </Text>
                    <View className="flex-row gap-1 mt-1.5 flex-wrap">
                      {d.products.map((p) => (
                        <Text
                          key={p.id}
                          className="text-xs text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded-md"
                        >
                          {p.quantity}
                          {p.unit} {p.name}
                        </Text>
                      ))}
                    </View>
                  </View>
                  <View className="ml-3 items-end gap-1">
                    <View className="bg-orange-50 px-2 py-1 rounded-lg">
                      <Text className="text-orange-600 text-xs font-bold">
                        #{d.routeOrder}
                      </Text>
                    </View>
                    {d.bottlesToCollect > 0 && (
                      <View className="flex-row items-center gap-1 bg-cyan-50 px-2 py-1 rounded-lg">
                        <MaterialCommunityIcons
                          name="bottle-soda-outline"
                          size={12}
                          color="#0E7490"
                        />
                        <Text className="text-cyan-700 text-xs">
                          {d.bottlesToCollect}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Shift */}
        <Text className="text-navy font-bold text-base px-5 mt-5 mb-3">
          Shift
        </Text>
        <View className="mx-4 bg-white rounded-2xl p-4 border border-gray-100">
          <View className="flex-row gap-3">
            <TouchableOpacity className="flex-1 bg-delivered py-3 rounded-xl items-center flex-row justify-center gap-2">
              <Ionicons name="log-in-outline" size={16} color="white" />
              <Text className="text-white font-bold text-sm">Check In</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-gray-100 py-3 rounded-xl items-center flex-row justify-center gap-2">
              <Ionicons name="log-out-outline" size={16} color="#607D8B" />
              <Text className="text-slate font-semibold text-sm">
                Check Out
              </Text>
            </TouchableOpacity>
          </View>
          <Text className="text-slate text-xs text-center mt-3">
            Hub: {rider?.hubName} · Route: {rider?.routeId}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}