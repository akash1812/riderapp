import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../src/store/deliveryStore';
import { DeliveryStatus } from '../../src/types';

const STATUS_ICON: Record<DeliveryStatus, { name: any; color: string }> = {
  delivered: { name: 'checkmark-circle',  color: '#2E7D32' },
  failed:    { name: 'close-circle',      color: '#C62828' },
  skipped:   { name: 'remove-circle',     color: '#607D8B' },
  pending:   { name: 'radio-button-off',  color: '#E65100' },
};

export default function RouteScreen() {
  const { deliveries } = useDeliveryStore();
  const sorted = [...deliveries].sort((a, b) => a.routeOrder - b.routeOrder);

  const done = deliveries.filter((d) => d.status === 'delivered').length;
  const total = deliveries.length;

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6 rounded-b-3xl">
        <Text className="text-white text-xl font-bold mb-1">
          Route Overview
        </Text>
        <Text className="text-blue-300 text-sm">
          {total} stops · {done} completed
        </Text>
      </View>

      {/* Map placeholder */}
      <TouchableOpacity
        onPress={() =>
          Linking.openURL(
            'https://maps.google.com/?q=Worli,Mumbai'
          )
        }
        className="mx-4 mt-4 bg-slate-100 rounded-2xl border border-gray-200 items-center justify-center"
        style={{ height: 160 }}
      >
        <Ionicons name="map" size={44} color="#90A4AE" />
        <Text className="text-slate text-sm mt-2 font-medium">
          Open in Google Maps
        </Text>
        <Text className="text-gray-400 text-xs mt-0.5">
          Tap to view full route
        </Text>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
      >
        <Text className="text-navy font-bold mb-4 mt-2">Stop Sequence</Text>

        {sorted.map((d, index) => {
          const si = STATUS_ICON[d.status];
          const isLast = index === sorted.length - 1;

          return (
            <View key={d.id} className="flex-row">
              {/* Timeline column */}
              <View className="items-center mr-3" style={{ width: 28 }}>
                <Ionicons name={si.name} size={22} color={si.color} />
                {!isLast && (
                  <View
                    className="w-0.5 bg-gray-200 flex-1 my-1"
                    style={{ minHeight: 28 }}
                  />
                )}
              </View>

              {/* Card */}
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(
                    `https://maps.google.com/?q=${d.customer.lat},${d.customer.lng}&label=${encodeURIComponent(d.customer.name)}`
                  )
                }
                className="flex-1 bg-white rounded-2xl p-3 mb-3 border border-gray-100"
                activeOpacity={0.85}
              >
                <View className="flex-row justify-between items-center">
                  <Text className="text-navy font-bold text-sm">
                    {d.customer.name}
                  </Text>
                  <Text className="text-slate text-xs">#{d.routeOrder}</Text>
                </View>
                <Text
                  className="text-slate text-xs mt-0.5"
                  numberOfLines={1}
                >
                  {d.customer.address}
                </Text>
                <View className="flex-row gap-1 mt-2 flex-wrap">
                  {d.products.map((p) => (
                    <Text
                      key={p.id}
                      className="text-blue-700 text-xs bg-blue-50 px-1.5 py-0.5 rounded-md"
                    >
                      {p.quantity}
                      {p.unit} {p.name}
                    </Text>
                  ))}
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}