import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../../src/store/deliveryStore';
import { Delivery, DeliveryStatus } from '../../../src/types';

const STATUS_CONFIG: Record<
  DeliveryStatus,
  { bg: string; text: string; label: string }
> = {
  pending:   { bg: 'bg-orange-50',  text: 'text-orange-600', label: 'Pending' },
  delivered: { bg: 'bg-green-50',   text: 'text-green-700',  label: 'Delivered' },
  failed:    { bg: 'bg-red-50',     text: 'text-red-700',    label: 'Failed' },
  skipped:   { bg: 'bg-gray-100',   text: 'text-gray-500',   label: 'Skipped' },
};

const FILTERS: { label: string; value: 'all' | DeliveryStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Done', value: 'delivered' },
  { label: 'Failed', value: 'failed' },
];

function DeliveryCard({ item }: { item: Delivery }) {
  const cfg = STATUS_CONFIG[item.status];

  return (
    <TouchableOpacity
      onPress={() => router.push(`/(tabs)/deliveries/${item.id}` as any)}
      activeOpacity={0.85}
      className="bg-white mx-4 mb-3 rounded-2xl p-4 border border-gray-100"
    >
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1 mr-3">
          <Text className="text-navy font-bold text-base">
            {item.customer.name}
          </Text>
          <Text className="text-slate text-xs mt-0.5" numberOfLines={1}>
            {item.customer.address}
          </Text>
        </View>
        <View className="items-end gap-1">
          <Text className="text-slate text-xs">#{item.routeOrder}</Text>
          <View className={`px-2 py-1 rounded-lg ${cfg.bg}`}>
            <Text className={`text-xs font-semibold ${cfg.text}`}>
              {cfg.label}
            </Text>
          </View>
        </View>
      </View>

      {/* Products */}
      <View className="flex-row flex-wrap gap-1.5 mb-2">
        {item.products.map((p) => (
          <View key={p.id} className="bg-blue-50 px-2 py-0.5 rounded-md">
            <Text className="text-blue-700 text-xs">
              {p.quantity}
              {p.unit} {p.name}
            </Text>
          </View>
        ))}
      </View>

      {/* Bottle indicator */}
      {item.bottlesToCollect > 0 && (
        <View className="flex-row items-center gap-1.5 mb-2">
          <MaterialCommunityIcons
            name="bottle-soda-outline"
            size={13}
            color="#0E7490"
          />
          <Text className="text-cyan-700 text-xs">
            Collect {item.bottlesToCollect} bottle
            {item.bottlesToCollect > 1 ? 's' : ''}
          </Text>
        </View>
      )}

      {/* Action buttons for pending */}
      {item.status === 'pending' && (
        <View className="flex-row gap-2 pt-3 border-t border-gray-50">
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/(tabs)/deliveries/confirm',
                params: { id: item.id },
              } as any)
            }
            className="flex-1 bg-delivered py-2.5 rounded-xl items-center"
          >
            <Text className="text-white text-xs font-bold">✓ Delivered</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: '/(tabs)/deliveries/failed',
                params: { id: item.id },
              } as any)
            }
            className="flex-1 bg-red-50 py-2.5 rounded-xl items-center border border-red-100"
          >
            <Text className="text-failed text-xs font-semibold">✗ Failed</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              useDeliveryStore
                .getState()
                .skipDelivery(item.id, 'Skipped by rider')
            }
            className="bg-gray-100 px-3 py-2.5 rounded-xl items-center"
          >
            <Text className="text-slate text-xs font-medium">Skip</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function DeliveryListScreen() {
  const { filter, setFilter, filtered } = useDeliveryStore();
  const items = filtered();
  const { deliveries } = useDeliveryStore();
  const pendingCount = deliveries.filter((d) => d.status === 'pending').length;

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-5 rounded-b-3xl">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-xl font-bold">
            Today's Deliveries
          </Text>
          <View className="bg-gold px-3 py-1 rounded-full">
            <Text className="text-white text-xs font-bold">
              {pendingCount} pending
            </Text>
          </View>
        </View>

        <View className="flex-row bg-white/10 rounded-xl p-1 gap-1">
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f.value}
              onPress={() => setFilter(f.value)}
              className={`flex-1 py-2 rounded-lg items-center ${
                filter === f.value ? 'bg-gold' : ''
              }`}
            >
              <Text
                className={`text-xs font-bold ${
                  filter === f.value ? 'text-white' : 'text-blue-300'
                }`}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(d) => d.id}
        renderItem={({ item }) => <DeliveryCard item={item} />}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center py-20">
            <Ionicons name="cube-outline" size={52} color="#B0BEC5" />
            <Text className="text-slate mt-3 font-medium">
              No deliveries in this filter
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}