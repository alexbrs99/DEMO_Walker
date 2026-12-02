export const DEMO_ORDER_STORAGE_KEY = 'wp_demo_order';

export interface DemoOrderRecord {
  orderRef: string;
  programId: string;
  price: number;
  currency: string;
  timestamp: string;
}
