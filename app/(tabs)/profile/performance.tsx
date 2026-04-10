import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../../src/store/deliveryStore';

export default function PerformanceScreen() {
  const { deliveries } = useDeliveryStore();
  const total = deliveries.length;
  const delivered = deliveries.filter((d) => d.status === 'delivered').length;
  const failed = deliveries.filter((d) => d.status === 'failed').length;
  const skipped = deliveries.filter((d) => d.status === 'skipped').length;
  const pending = deliveries.filter((d) => d.status === 'pending').length;
  const rate = total > 0 ? Math.round((delivered / total) * 100) : 0;

  const bars = [
    { label: 'Delivered', value: delivered, max: total, color: 'bg-green-500' },
    { label: 'Pending',   value: pending,   max: total, color: 'bg-orange-400' },
    { label: 'Failed',    value: failed,    max: total, color: 'bg-red-500' },
    { label: 'Skipped',   value: skipped,   max: total, color: 'bg-gray-400' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6 rounded-b-3xl">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Performance</Text>
        <Text className="text-blue-300 text-sm">Today's metrics</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Rate circle */}
        <View className="bg-white rounded-2xl p-6 border border-gray-100 items-center mb-4">
          <View
            className="w-32 h-32 rounded-full border-8 border-gold items-center justify-center mb-3"
          >
            <Text className="text-navy text-4xl font-bold">{rate}%</Text>
          </View>
          <Text className="text-navy font-bold text-base">
            Delivery Success Rate
          </Text>
          <Text className="text-slate text-sm">
            {delivered} of {total} deliveries completed
          </Text>
        </View>

        {/* Bar chart */}
        <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
          <Text className="text-navy font-bold mb-4">Breakdown</Text>
          {bars.map((b) => (
            <View key={b.label} className="mb-3">
              <View className="flex-row justify-between mb-1">
                <Text className="text-slate text-sm">{b.label}</Text>
                <Text className="text-navy font-semibold text-sm">
                  {b.value}
                </Text>
              </View>
              <View className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <View
                  className={`h-2.5 rounded-full ${b.color}`}
                  style={{
                    width: b.max > 0 ? `${(b.value / b.max) * 100}%` : '0%',
                  }}
                />
              </View>
            </View>
          ))}
        </View>

        {/* Metric tiles */}
        <View className="flex-row flex-wrap gap-3">
          {[
            { label: 'Total Assigned', value: total, bg: 'bg-blue-50', text: 'text-navy' },
            { label: 'Avg per hour', value: '~3.2', bg: 'bg-purple-50', text: 'text-purple-800' },
            { label: 'Bottles collected', value: deliveries.reduce((s, d) => s + d.bottlesCollected, 0), bg: 'bg-cyan-50', text: 'text-cyan-800' },
            { label: 'On-time rate', value: '91%', bg: 'bg-green-50', text: 'text-green-700' },
          ].map((m) => (
            <View
              key={m.label}
              className={`${m.bg} rounded-2xl p-4 border border-gray-100`}
              style={{ width: '47%' }}
            >
              <Text className={`text-2xl font-bold ${m.text}`}>
                {m.value}
              </Text>
              <Text className="text-slate text-xs mt-1">{m.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}