import { getSupabase } from "@shared/api";

// После MVP
export const getOrderItems = async (deliveryId: string) => {
    const supabase = getSupabase();

    return supabase
        .from('orders')
        .select(`
            id,
            status,
            order_items (
                product_id,
                product_name,
                unit_price,
                weight,
                quantity
            )
        `)
        .eq('delivery_id', deliveryId)
        .neq('status', 'cancelled');
}