export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

// Значения соответствуют CHECK-ограничениям в SQL.
export type UserRole = 'admin' | 'customer';
export type DeliveryStatus = 'open' | 'closed' | 'completed';
export type OrderStatus = 'new' | 'processing' | 'completed' | 'cancelled';

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    role: UserRole;
                    created_at: string;
                };
                Insert: {
                    id: string;
                    role?: UserRole;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    role?: UserRole;
                    created_at?: string;
                };
                Relationships: [];
            };

            app_settings: {
                Row: {
                    singleton: boolean;
                    store_timezone: string;
                };
                Insert: {
                    singleton?: boolean;
                    store_timezone?: string;
                };
                Update: {
                    singleton?: boolean;
                    store_timezone?: string;
                };
                Relationships: [];
            };

            products: {
                Row: {
                    id: string;
                    name: string;
                    description: string | null;
                    price: number;
                    weight: number;
                    image_url: string | null;
                    product_url: string | null;
                    is_active: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: number;
                    name: string;
                    description?: string | null;
                    price: number;
                    weight: number;
                    image_url?: string | null;
                    product_url?: string | null;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    description?: string | null;
                    price?: number;
                    weight?: number;
                    image_url?: string | null;
                    product_url?: string | null;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [];
            };

            deliveries: {
                Row: {
                    id: string;
                    deadline_date: string;
                    status: DeliveryStatus;
                    created_at: string;
                    closed_at: string | null;
                };
                Insert: {
                    id?: string;
                    deadline_date?: string;
                    status?: DeliveryStatus;
                    created_at?: string;
                    closed_at?: string | null;
                };
                Update: {
                    id?: string;
                    deadline_date?: string;
                    status?: DeliveryStatus;
                    created_at?: string;
                    closed_at?: string | null;
                };
                Relationships: [];
            };

            orders: {
                Row: {
                    id: string;
                    delivery_id: string;
                    customer_name: string;
                    phone: string;
                    email: string;
                    total_amount: number;
                    status: OrderStatus;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    delivery_id: string;
                    customer_name: string;
                    phone: string;
                    email: string;
                    total_amount: number;
                    status?: OrderStatus;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    delivery_id?: string;
                    customer_name?: string;
                    phone?: string;
                    email?: string;
                    total_amount?: number;
                    status?: OrderStatus;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 'orders_delivery_id_fkey';
                        columns: ['delivery_id'];
                        isOneToOne: false;
                        referencedRelation: 'deliveries';
                        referencedColumns: ['id'];
                    },
                ];
            };

            order_items: {
                Row: {
                    id: string;
                    order_id: string;
                    product_id: string | null;
                    product_name: string;
                    unit_price: number;
                    weight: number;
                    quantity: number;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    order_id: string;
                    product_id?: string | null;
                    product_name: string;
                    unit_price: number;
                    weight: number;
                    quantity: number;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    order_id?: string;
                    product_id?: string | null;
                    product_name?: string;
                    unit_price?: number;
                    weight?: number;
                    quantity?: number;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: 'order_items_order_id_fkey';
                        columns: ['order_id'];
                        isOneToOne: false;
                        referencedRelation: 'orders';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'order_items_product_id_fkey';
                        columns: ['product_id'];
                        isOneToOne: false;
                        referencedRelation: 'products';
                        referencedColumns: ['id'];
                    },
                ];
            };
        };

        Views: {
            [_ in never]: never;
        };

        Functions: {
            is_admin: {
                Args: Record<PropertyKey, never>;
                Returns: boolean;
            };
            create_order: {
                Args: {
                    p_customer_name: string;
                    p_phone: string;
                    p_email: string;
                    p_items: Json;
                };
                Returns: string;
            };
            create_delivery: {
                Args: {
                    p_deadline_date: string;
                };
                Returns: string;
            };
            close_delivery: {
                Args: {
                    p_delivery_id: string;
                };
                Returns: undefined;
            };
            complete_delivery: {
                Args: {
                    p_delivery_id: string;
                };
                Returns: undefined;
            };
        };

        Enums: {
            [_ in never]: never;
        };

        CompositeTypes: {
            [_ in never]: never;
        };
    };
}
