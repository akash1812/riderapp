import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useNotificationStore } from '../../src/store/notificationStore';
import { Notification } from '../../src/types';

dayjs.extend(relativeTime);

const TYPE_CONFIG: Record
  Notification['type'],
  { icon: any; color: string; bg: string }
> = {
  order:   { icon: 'cube-outline',          color: '#1A3C6E', bg: 'bg-blue-50' },
  alert:   { icon: 'warning-outline',       color: '#E65100', bg: 'bg-orange-50' },
  payment: { icon: 'card-outline',          color: '#2E7D32', bg: 'bg-green-50' },
  info:    { icon: 'information-circle-outline', color: '#607D8B', bg: 'bg-gray-100' },
};

export default function NotificationsScreen() {
  const { notifications, markRead, markAllRead } = useNotificationStore();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <SafeAreaView className="flex-1 bg-milk">
      <View className="bg-navy px-5 pt-4 pb-6 rounded-b-3xl">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-white text-xl font-bold">Notifications</Text>
            <Text className="text-blue-300 text-sm">
              {unread} unread
            </Text>
          </View>
          {unread > 0 && (
            <TouchableOpacity
              onPress={markAllRead}
              className="bg-white/10 px-3 py-2 rounded-xl"
            >
              <Text className="text-white text-xs font-medium">
                Mark all read
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(n) => n.id}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const cfg = TYPE_CONFIG[item.type];
          return (
            <TouchableOpacity
              onPress={() => markRead(item.id)}
              className={`mx-4 mb-2 rounded-2xl p-4 border flex-row gap-3 ${
                item.read
                  ? 'bg-white border-gray-100'
                  : 'bg-blue-50 border-blue-100'
              }`}
              activeOpacity={0.85}
            >
              <View
                className={`w-10 h-10 rounded-full items-center justify-center ${cfg.bg}`}
              >
                <Ionicons name={cfg.icon} size={20} color={cfg.color} />
              </View>
              <View className="flex-1">
                <View className="flex-row justify-between items-start">
                  <Text className="text-navy font-bold text-sm flex-1 mr-2">
                    {item.title}
                  </Text>
                  {!item.read && (
                    <View className="w-2 h-2 rounded-full bg-gold mt-1" />
                  )}
                </View>
                <Text className="text-slate text-sm mt-0.5">{item.body}</Text>
                <Text className="text-gray-400 text-xs mt-1.5">
                  {dayjs(item.createdAt).fromNow()}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}