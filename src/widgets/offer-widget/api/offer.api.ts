import { Offer } from "@entities/offer";
import { ProductCart } from "@entities/cart";
import { getSupabase } from "@shared/api";

export const createOfferByCustomer = async (offerForm: Offer, cart: ProductCart[]) => {
    const supabase = getSupabase();

    return supabase.rpc('create_order', {
        p_customer_name: offerForm.customer_name,
        p_email: offerForm.email,
        p_phone: offerForm.phone,
        p_items: cart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity,
        })),
    });
};