export type DeliveryStatus = 'pending' | 'delivered' | 'failed' | 'skipped';

export type FailureReason =
  | 'customer_unavailable'
  | 'gate_locked'
  | 'insufficient_balance'
  | 'product_shortage'
  | 'wrong_address'
  | 'other';

export interface Product {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  area: string;
  lat: number;
  lng: number;
  apartmentNotes?: string;
  preferredTime?: string;
}

export interface Delivery {
  id: string;
  customer: Customer;
  products: Product[];
  status: DeliveryStatus;
  routeOrder: number;
  deliveryNotes?: string;
  remarks?: string;
  bottlesToCollect: number;
  bottlesCollected: number;
  deliveredAt?: string;
  photoUri?: string;
  failureReason?: FailureReason;
}

export interface Rider {
  id: string;
  name: string;
  phone: string;
  hubId: string;
  hubName: string;
  routeId: string;
  routeName: string;
  avatarInitials: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'order' | 'alert' | 'info' | 'payment';
  read: boolean;
  createdAt: string;
}