import { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';

export default function OTPScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const { login } = useAuthStore();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const refs = useRef<(TextInput | null)[]>([]);

  const handleChange = (val: string, idx: number) => {
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) refs.current[idx + 1]?.focus();
    if (!val && idx > 0) refs.current[idx - 1]?.focus();
  };

  const handleVerify = async () => {
    if (otp.join('').length !== 6) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    await login(phone ?? '');
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView className="flex-1 bg-navy">
      <View className="flex-1 px-8 pt-10">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mb-8 w-10 h-10 items-center justify-center"
        >
          <Text className="text-white text-2xl">←</Text>
        </TouchableOpacity>

        <Text className="text-white text-2xl font-bold mb-1">Enter OTP</Text>
        <Text className="text-blue-300 mb-10">Sent to +91 {phone}</Text>

        <View className="flex-row justify-between mb-8">
          {otp.map((digit, i) => (
            <TextInput
              key={i}
              ref={(r) => {
                refs.current[i] = r;
              }}
              className={`w-12 h-14 text-center text-white text-2xl font-bold rounded-xl border ${
                digit
                  ? 'border-gold bg-white/10'
                  : 'border-white/20 bg-white/5'
              }`}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(v) => handleChange(v, i)}
            />
          ))}
        </View>

        <TouchableOpacity
          onPress={handleVerify}
          disabled={otp.join('').length !== 6 || loading}
          activeOpacity={0.85}
          className={`py-4 rounded-2xl items-center mb-4 ${
            otp.join('').length === 6 ? 'bg-gold' : 'bg-white/20'
          }`}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-base">
              Verify & Continue
            </Text>
          )}
        </TouchableOpacity>

        <Text className="text-center text-blue-400 text-sm">
          Tip: Any 6 digits work in demo mode
        </Text>
      </View>
    </SafeAreaView>
  );
}