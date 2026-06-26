export interface OrderItem {
  name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  tracking_code: string;
  status_code: OrderStatus; // 👈 CLAVE
  current_status: string;
  vehicle: string;
  category: string;
  receiver: string;
  transferDate: string;
  arrivalAddress: string;
  startAddress: string;
  estimatedDeliveryDate: string;

  driver: string;

  priority?: "normal" | "warning" | "danger";
  daysLeft: number;

  created_at?: string;
  
}


export type OrderStatus =
  | "created"
  | "confirmed"
  | "in_transit"
  | "ending"
  | "delivered"
  | "cancelled";