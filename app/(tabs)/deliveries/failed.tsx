import { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../../src/store/deliveryStore';
import { FailureReason } from '../../../src/types';

const REASONS: { label: string; value: FailureReason }[] = [
  { label: 'Customer unavailable', value: 'customer_unavailable' },
  { label: 'Gate locked', value: 'gate_locked' },
  { label: 'Insufficient wallet balance', value: 'insufficient_balance' },
  { label: 'Product shortage', value: 'product_shortage' },
  { label: 'Wrong address', value: 'wrong_address' },
  { label: 'Other reason', value: 'other' },
];

export default function FailedDeliveryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getById, markFailed } = useDeliveryStore();
  const delivery = getById(id!);

  const [reason, setReason] = useState<FailureReason | null>(null);
  const [remarks, setRemarks] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!reason) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    markFailed(id!, reason, remarks);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    setLoading(false);
    router.replace('/(tabs)/deliveries');
  };

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6 rounded-b-3xl">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Mark as Failed</Text>
        <Text className="text-blue-300 text-sm">
          {delivery?.customer.name}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-navy font-bold mb-3">Select Reason</Text>
        {REASONS.map((r) => (
          <TouchableOpacity
            key={r.value}
            onPress={() => setReason(r.value)}
            className={`py-3.5 px-4 rounded-xl mb-2 border flex-row items-center justify-between ${
              reason === r.value
                ? 'bg-red-50 border-red-200'
                : 'bg-white border-gray-100'
            }`}
          >
            <Text
              className={`font-medium ${
                reason === r.value ? 'text-failed' : 'text-navy'
              }`}
            >
              {r.label}
            </Text>
            {reason === r.value && (
              <Ionicons name="checkmark-circle" size={20} color="#C62828" />
            )}
          </TouchableOpacity>
        ))}

        <Text className="text-navy font-bold mt-5 mb-2">
          Remarks{' '}
          <Text className="text-slate font-normal">(optional)</Text>
        </Text>
        <TextInput
          value={remarks}
          onChangeText={setRemarks}
          placeholder="Add notes for ops team..."
          placeholderTextColor="#90A4AE"
          multiline
          numberOfLines={4}
          className="bg-white border border-gray-100 rounded-xl p-4 text-navy text-sm"
          textAlignVertical="top"
          style={{ minHeight: 100 }}
        />

        <TouchableOpacity
          onPress={submit}
          disabled={!reason || loading}
          activeOpacity={0.85}
          className={`mt-6 py-4 rounded-2xl items-center ${
            reason ? 'bg-failed' : 'bg-gray-200'
          }`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              className={`font-bold text-base ${
                reason ? 'text-white' : 'text-gray-400'
              }`}
            >
              Submit Failed Delivery
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}