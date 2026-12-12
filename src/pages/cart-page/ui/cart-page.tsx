'use client'
import {
    OfferWidget
} from "@widgets/offer-widget";
import {
    ProductCartCard
} from "@widgets/product-cart-card";
import {
    useCart
} from "@features/cart";
import {
    getDelivery,
    useDelivery
} from "@features/deliveries";
import {useEffect} from "react";

export const CartPage = () => {
    const cart = useCart();
    const delivery = useDelivery();

    useEffect(() => {
        void getDelivery();
    }, [cart]);

    return (
        <div
            className="flex flex-row gap-4"
        >
            <div
                className="flex w-full max-h-[90vh] flex-col gap-4 scrollbar-gutter overflow-y-auto"
            >
                {cart?.map((product, index) => {
                    return (
                        <ProductCartCard
                            key={index}
                            product={product}
                            disabledCart={delivery?.status !== 'open'}
                        />
                    )
                })}
            </div>

            <div
                className="w-full"
            >
                <OfferWidget
                    disabledCart={delivery?.status !== 'open'}
                />
            </div>
        </div>
    );
};

export default CartPage;
