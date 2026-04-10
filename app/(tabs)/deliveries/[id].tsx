import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../../src/store/deliveryStore';

const STATUS_LABEL: Record<string, { label: string; color: string }> = {
  pending:   { label: 'Pending',   color: 'text-orange-600' },
  delivered: { label: 'Delivered', color: 'text-green-700' },
  failed:    { label: 'Failed',    color: 'text-red-700' },
  skipped:   { label: 'Skipped',   color: 'text-gray-500' },
};

export default function DeliveryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const getById = useDeliveryStore((s) => s.getById);
  const delivery = getById(id!);

  if (!delivery) {
    return (
      <SafeAreaView className="flex-1 bg-milk items-center justify-center">
        <Text className="text-slate">Delivery not found</Text>
      </SafeAreaView>
    );
  }

  const { customer, products, status, bottlesToCollect, deliveryNotes, remarks, failureReason } =
    delivery;
  const sl = STATUS_LABEL[status];

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View className="flex-row justify-between items-end">
          <View>
            <Text className="text-blue-300 text-xs">
              Stop #{delivery.routeOrder}
            </Text>
            <Text className="text-white text-xl font-bold mt-0.5">
              {customer.name}
            </Text>
            <Text className="text-blue-300 text-sm">{customer.area}</Text>
          </View>
          <Text className={`font-bold text-sm ${sl.color} bg-white/10 px-3 py-1.5 rounded-xl`}>
            {sl.label}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        {/* Contact */}
        <View className="mx-4 mt-4 bg-white rounded-2xl p-4 border border-gray-100">
          <Text className="text-navy font-bold mb-3">Contact & Address</Text>
          <Text className="text-slate text-sm mb-1">{customer.address}</Text>
          {customer.apartmentNotes && (
            <View className="bg-orange-50 rounded-xl p-3 mt-2">
              <Text className="text-orange-700 text-xs">
                📝 {customer.apartmentNotes}
              </Text>
            </View>
          )}
          {customer.preferredTime && (
            <Text className="text-slate text-xs mt-2">
              ⏰ Preferred: {customer.preferredTime}
            </Text>
          )}

          <View className="flex-row gap-3 mt-4">
            <TouchableOpacity
              onPress={() => Linking.openURL(`tel:${customer.phone}`)}
              className="flex-1 flex-row items-center justify-center bg-blue-50 py-3 rounded-xl gap-2"
            >
              <Ionicons name="call" size={18} color="#0F2D5E" />
              <Text className="text-navy font-semibold text-sm">
                {customer.phone}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  `https://maps.google.com/?q=${customer.lat},${customer.lng}`
                )
              }
              className="flex-1 flex-row items-center justify-center bg-teal-50 py-3 rounded-xl gap-2"
            >
              <Ionicons name="navigate" size={18} color="#0F6E56" />
              <Text className="text-teal-800 font-semibold text-sm">
                Navigate
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Products */}
        <View className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-gray-100">
          <Text className="text-navy font-bold mb-3">Products</Text>
          {products.map((p, i) => (
            <View
              key={p.id}
              className={`flex-row justify-between py-3 ${
                i < products.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <Text className="text-slate text-sm">{p.name}</Text>
              <Text className="text-navy font-semibold text-sm">
                {p.quantity} {p.unit}
              </Text>
            </View>
          ))}
        </View>

        {/* Bottles */}
        {bottlesToCollect > 0 && (
          <View className="mx-4 mt-3 bg-cyan-50 rounded-2xl p-4 border border-cyan-100">
            <View className="flex-row items-center gap-2">
              <MaterialCommunityIcons
                name="bottle-soda-outline"
                size={22}
                color="#0E7490"
              />
              <View>
                <Text className="text-cyan-800 font-bold">
                  Collect {bottlesToCollect} empty bottle
                  {bottlesToCollect > 1 ? 's' : ''}
                </Text>
                <Text className="text-cyan-600 text-xs mt-0.5">
                  Update count in Bottles tab
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Notes */}
        {deliveryNotes && (
          <View className="mx-4 mt-3 bg-yellow-50 rounded-2xl p-4 border border-yellow-100">
            <Text className="text-yellow-800 text-sm font-medium mb-1">
              Delivery Note
            </Text>
            <Text className="text-yellow-700 text-sm">{deliveryNotes}</Text>
          </View>
        )}

        {/* Failure info */}
        {status === 'failed' && (
          <View className="mx-4 mt-3 bg-red-50 rounded-2xl p-4 border border-red-100">
            <Text className="text-red-700 font-bold mb-1">
              Failed:{' '}
              {failureReason?.replace(/_/g, ' ')}
            </Text>
            {remarks && (
              <Text className="text-red-600 text-sm">{remarks}</Text>
            )}
          </View>
        )}
      </ScrollView>

      {/* Action bar */}
      {status === 'pending' && (
        <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 pt-3 pb-8">
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/deliveries/confirm',
                  params: { id },
                } as any)
              }
              className="flex-1 bg-delivered py-3.5 rounded-2xl items-center"
            >
              <Text className="text-white font-bold">✓ Mark Delivered</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/deliveries/failed',
                  params: { id },
                } as any)
              }
              className="bg-red-50 px-5 py-3.5 rounded-2xl items-center border border-red-100"
            >
              <Text className="text-failed font-semibold">Failed</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}