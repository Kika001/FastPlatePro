export const orderStatus = ['pending', 'preparing', 'ready', 'completed', 'cancelled', 'draft', 'ordered', 'received'] as const;
export type OrderStatus = typeof orderStatus[number];

export interface Order {
    id: number; 
    location_id: number; 
    user_id: string; 
    total_amount: number; 
    payment_method: 'cash' | 'card' | 'mobile_payment' | 'other'; 
    transaction_time: Date; 
    created_at: Date; 
    status: OrderStatus;
    customer_name?: string;
    order_number?: string;
    created_date?: string | Date;
    preparation_time?: number;
    supplier_id?: number;
    order_date?: Date;
    expected_delivery_date?: Date | null;
    total_cost?: number;
    notes?: string | null;
    updated_at?: Date;
}