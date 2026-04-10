import { create } from 'zustand';
import { Delivery, DeliveryStatus, FailureReason } from '../types';
import { DUMMY_DELIVERIES } from '../data/dummy';

type FilterType = 'all' | DeliveryStatus;

interface DeliveryState {
  deliveries: Delivery[];
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  filtered: () => Delivery[];
  getById: (id: string) => Delivery | undefined;
  markDelivered: (id: string, photoUri?: string) => void;
  markFailed: (id: string, reason: FailureReason, remarks: string) => void;
  skipDelivery: (id: string, remarks?: string) => void;
  updateBottles: (id: string, count: number) => void;
}

export const useDeliveryStore = create<DeliveryState>((set, get) => ({
  deliveries: DUMMY_DELIVERIES,
  filter: 'all',

  setFilter: (filter) => set({ filter }),

  filtered: () => {
    const { deliveries, filter } = get();
    return filter === 'all'
      ? deliveries
      : deliveries.filter((d) => d.status === filter);
  },

  getById: (id) => get().deliveries.find((d) => d.id === id),

  markDelivered: (id, photoUri) =>
    set((s) => ({
      deliveries: s.deliveries.map((d) =>
        d.id === id
          ? {
              ...d,
              status: 'delivered',
              deliveredAt: new Date().toISOString(),
              photoUri,
            }
          : d
      ),
    })),

  markFailed: (id, reason, remarks) =>
    set((s) => ({
      deliveries: s.deliveries.map((d) =>
        d.id === id
          ? { ...d, status: 'failed', failureReason: reason, remarks }
          : d
      ),
    })),

  skipDelivery: (id, remarks) =>
    set((s) => ({
      deliveries: s.deliveries.map((d) =>
        d.id === id ? { ...d, status: 'skipped', remarks } : d
      ),
    })),

  updateBottles: (id, count) =>
    set((s) => ({
      deliveries: s.deliveries.map((d) =>
        d.id === id ? { ...d, bottlesCollected: count } : d
      ),
    })),
}));