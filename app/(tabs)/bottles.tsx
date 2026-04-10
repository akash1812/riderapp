import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../src/store/deliveryStore';
import { Delivery } from '../../src/types';

function BottleRow({ delivery }: { delivery: Delivery }) {
  const updateBottles = useDeliveryStore((s) => s.updateBottles);
  const { bottlesToCollect, bottlesCollected, customer, status } = delivery;

  const adjust = (delta: number) => {
    const next = Math.max(
      0,
      Math.min(bottlesToCollect, bottlesCollected + delta)
    );
    updateBottles(delivery.id, next);
    if (next === bottlesToCollect && delta > 0) {
      Alert.alert(
        '✓ All collected',
        `${bottlesToCollect} bottle${bottlesToCollect > 1 ? 's' : ''} logged for ${customer.name}`
      );
    }
  };

  const allCollected = bottlesCollected >= bottlesToCollect;

  return (
    <View
      className={`bg-white mx-4 mb-3 rounded-2xl p-4 border ${
        allCollected ? 'border-green-100' : 'border-gray-100'
      }`}
    >
      <View className="flex-row justify-between items-center mb-3">
        <View>
          <Text className="text-navy font-bold">{customer.name}</Text>
          <Text className="text-slate text-xs">{customer.area}</Text>
        </View>
        <View
          className={`px-2 py-1 rounded-lg ${
            allCollected ? 'bg-green-50' : 'bg-cyan-50'
          }`}
        >
          <Text
            className={`text-xs font-semibold ${
              allCollected ? 'text-green-700' : 'text-cyan-700'
            }`}
          >
            {allCollected ? '✓ Done' : `${status}`}
          </Text>
        </View>
      </View>

      <View
        className={`flex-row items-center justify-between rounded-xl p-3 ${
          allCollected ? 'bg-green-50' : 'bg-cyan-50'
        }`}
      >
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons
            name="bottle-soda-outline"
            size={20}
            color={allCollected ? '#2E7D32' : '#0E7490'}
          />
          <View>
            <Text
              className={`text-sm font-medium ${
                allCollected ? 'text-green-800' : 'text-cyan-800'
              }`}
            >
              {bottlesToCollect} bottle{bottlesToCollect > 1 ? 's' : ''}
            </Text>
            <Text
              className={`text-xs ${
                allCollected ? 'text-green-600' : 'text-cyan-600'
              }`}
            >
              Collected: {bottlesCollected}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            onPress={() => adjust(-1)}
            disabled={bottlesCollected === 0}
            className={`w-9 h-9 rounded-full items-center justify-center border ${
              bottlesCollected > 0
                ? 'bg-white border-cyan-200'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <Text
              className={`text-lg font-bold leading-none ${
                bottlesCollected > 0 ? 'text-cyan-700' : 'text-gray-300'
              }`}
            >
              −
            </Text>
          </TouchableOpacity>

          <Text className="text-navy font-bold text-lg w-6 text-center">
            {bottlesCollected}
          </Text>

          <TouchableOpacity
            onPress={() => adjust(1)}
            disabled={allCollected}
            className={`w-9 h-9 rounded-full items-center justify-center ${
              !allCollected ? 'bg-cyan-600' : 'bg-gray-200'
            }`}
          >
            <Text
              className={`text-lg font-bold leading-none ${
                !allCollected ? 'text-white' : 'text-gray-400'
              }`}
            >
              +
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function BottlesScreen() {
  const { deliveries } = useDeliveryStore();
  const withBottles = deliveries.filter((d) => d.bottlesToCollect > 0);
  const totalExpected = withBottles.reduce(
    (s, d) => s + d.bottlesToCollect, 0
  );
  const totalCollected = withBottles.reduce(
    (s, d) => s + d.bottlesCollected, 0
  );
  const remaining = totalExpected - totalCollected;

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6 rounded-b-3xl">
        <Text className="text-white text-xl font-bold mb-3">
          Bottle Management
        </Text>
        <View className="flex-row gap-3">
          <View className="flex-1 bg-white/10 rounded-xl p-3">
            <Text className="text-white text-2xl font-bold">
              {totalExpected}
            </Text>
            <Text className="text-blue-300 text-xs">Expected</Text>
          </View>
          <View className="flex-1 bg-white/10 rounded-xl p-3">
            <Text className="text-gold text-2xl font-bold">
              {totalCollected}
            </Text>
            <Text className="text-blue-300 text-xs">Collected</Text>
          </View>
          <View className="flex-1 bg-white/10 rounded-xl p-3">
            <Text
              className={`text-2xl font-bold ${
                remaining > 0 ? 'text-red-400' : 'text-green-400'
              }`}
            >
              {remaining}
            </Text>
            <Text className="text-blue-300 text-xs">Remaining</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={withBottles}
        keyExtractor={(d) => d.id}
        renderItem={({ item }) => <BottleRow delivery={item} />}
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center py-20">
            <MaterialCommunityIcons
              name="bottle-soda-outline"
              size={52}
              color="#B0BEC5"
            />
            <Text className="text-slate mt-3 font-medium">
              No bottle pickups today
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}