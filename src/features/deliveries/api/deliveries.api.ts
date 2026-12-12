import { getSupabase } from "@shared/api";
import { Delivery, DeliveryForm } from "@entities/delivery";
import { PostgrestSingleResponse } from "@supabase/postgrest-js";

export const makeNewDelivery = async (form: DeliveryForm): Promise<PostgrestSingleResponse<Delivery>> => {
    const supabase = getSupabase();

    return supabase
        .from("deliveries")
        .insert({
            deadline_date: form.deadline_date,
            status: form.status ?? 'open',
            closed_at: form.closed_at,
        })
        .select()
        .single();
};

export const getCurrentDelivery = async () => {
    const supabase = getSupabase();

    return supabase
        .from("deliveries")
        .select("*")
        .order('deadline_date', { ascending: false })
        .limit(1)
        .single();
};

export const closePurchaseRequest = async () => {
    const supabase = getSupabase();

    return supabase
        .from("deliveries")
        .update({
            status: 'closed',
        })
        .eq('status', 'open')
        .select()
        .single();
};

export const completedPurchaseRequest = async () => {
    const supabase = getSupabase();

    return supabase
        .from("deliveries")
        .update({
            status: 'completed',
        })
        .eq('status', 'closed')
        .select()
        .single();
};
