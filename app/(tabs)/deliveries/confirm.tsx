import { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { useDeliveryStore } from '../../../src/store/deliveryStore';

export default function ConfirmDeliveryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getById, markDelivered } = useDeliveryStore();
  const delivery = getById(id!);

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickPhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const confirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    markDelivered(id!, photoUri ?? undefined);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(false);
    router.replace('/(tabs)/deliveries');
  };

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6 rounded-b-3xl">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Confirm Delivery</Text>
        <Text className="text-blue-300 text-sm">
          {delivery?.customer.name}
        </Text>
      </View>

      <View className="flex-1 px-5 py-6">
        <Text className="text-navy font-bold mb-3">
          Photo Proof{' '}
          <Text className="text-slate font-normal">(optional)</Text>
        </Text>

        <TouchableOpacity
          onPress={pickPhoto}
          activeOpacity={0.85}
          className="bg-white border-2 border-dashed border-gray-200 rounded-2xl overflow-hidden mb-5"
          style={{ height: 200 }}
        >
          {photoUri ? (
            <Image
              source={{ uri: photoUri }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Ionicons name="camera-outline" size={40} color="#B0BEC5" />
              <Text className="text-slate text-sm mt-2">
                Tap to take photo
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <View className="bg-blue-50 rounded-xl p-3 mb-6 flex-row items-center gap-3">
          <Ionicons name="location" size={18} color="#1A3C6E" />
          <Text className="text-navy text-sm flex-1">
            GPS location will be tagged automatically on confirm
          </Text>
        </View>

        <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-6">
          <Text className="text-navy font-bold mb-2">Summary</Text>
          {delivery?.products.map((p) => (
            <View key={p.id} className="flex-row justify-between py-1.5">
              <Text className="text-slate text-sm">{p.name}</Text>
              <Text className="text-navy font-semibold text-sm">
                {p.quantity} {p.unit}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          onPress={confirm}
          disabled={loading}
          activeOpacity={0.85}
          className="bg-delivered py-4 rounded-2xl items-center"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-base">
              ✓ Confirm Delivered
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}