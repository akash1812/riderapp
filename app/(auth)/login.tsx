import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (phone.length !== 10) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    router.push({ pathname: '/(auth)/otp', params: { phone } });
  };

  return (
    <SafeAreaView className="flex-1 bg-navy">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-8 justify-center">
          {/* Logo */}
          <View className="items-center mb-12">
            <View className="w-24 h-24 rounded-full bg-gold items-center justify-center mb-5">
              <Text className="text-white text-5xl font-bold">W</Text>
            </View>
            <Text className="text-white text-3xl font-bold tracking-tight">
              Worli Dairy
            </Text>
            <Text className="text-blue-300 text-sm mt-1">
              Delivery Partner Portal
            </Text>
          </View>

          <Text className="text-blue-200 text-sm font-medium mb-2 ml-1">
            Mobile Number
          </Text>
          <View className="flex-row items-center bg-white/10 border border-white/20 rounded-2xl px-4 mb-5">
            <Text className="text-white/60 text-base mr-2">+91</Text>
            <View className="w-px h-5 bg-white/20 mr-3" />
            <TextInput
              className="flex-1 text-white text-base py-4"
              placeholder="10-digit mobile number"
              placeholderTextColor="rgba(255,255,255,0.35)"
              keyboardType="phone-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <TouchableOpacity
            onPress={handleContinue}
            disabled={phone.length !== 10 || loading}
            activeOpacity={0.85}
            className={`py-4 rounded-2xl items-center ${
              phone.length === 10 ? 'bg-gold' : 'bg-white/20'
            }`}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-base">Send OTP</Text>
            )}
          </TouchableOpacity>
        </View>

        <Text className="text-center text-blue-400 text-xs pb-8 px-8">
          By continuing, you agree to Worli Dairy's terms of service
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}