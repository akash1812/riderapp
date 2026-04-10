import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Rider } from '../types';
import { DUMMY_RIDER } from '../data/dummy';

interface AuthState {
  isLoggedIn: boolean;
  rider: Rider | null;
  isLoading: boolean;
  login: (phone: string) => Promise<void>;
  logout: () => Promise<void>;
  loadSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  rider: null,
  isLoading: true,

  login: async (_phone: string) => {
    await AsyncStorage.setItem('rider', JSON.stringify(DUMMY_RIDER));
    set({ isLoggedIn: true, rider: DUMMY_RIDER });
  },

  logout: async () => {
    await AsyncStorage.removeItem('rider');
    set({ isLoggedIn: false, rider: null });
  },

  loadSession: async () => {
    try {
      const stored = await AsyncStorage.getItem('rider');
      if (stored) set({ isLoggedIn: true, rider: JSON.parse(stored) });
    } finally {
      set({ isLoading: false });
    }
  },
}));