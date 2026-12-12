import { createOfferByCustomer, IOfferStore, OfferInitialState } from "@widgets/offer-widget";
import { create, StateCreator } from "zustand";
import { Offer } from "@entities/offer";
import { ProductCart } from "@entities/cart";
import { clearCart } from "@features/cart";
import { immer } from "zustand/middleware/immer";
import { devtools } from "zustand/middleware";

const OfferStore: StateCreator<
    IOfferStore,
    [
        ['zustand/immer', never],
        ['zustand/devtools', never]
    ]
> = (set, get) => ({
    ...OfferInitialState,
    handleOnChangeOfferField: <K extends keyof Offer>(field: K, value: Offer[K]) => {
        set(state => {
            if (!state.offerForm) {
                state.offerForm = {
                    customer_name: "",
                    email: "",
                    phone: "",
                }
                state.offerForm[field] = value;
            } else {
                state.offerForm[field] = value;
            }
        }, false, `handleOnChangeOfferField/${field}`);
    },
    createOrder: async (cart: ProductCart[]) => {
        const offerForm = get().offerForm;

        console.debug(offerForm);
        if (!offerForm) return;

        set({ isLoadingOffer: true, errorMessage: null }, false, 'createOrder/START');

        try {
            const response = await createOfferByCustomer(offerForm, cart);
            if (response.error) {
                throw new Error(response.error.message);
            }
            clearCart();
            set({ offerForm: null }, false, 'createOrder/SUCCESS');
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла неизвестная ошибка';
            set({ errorMessage: errorMessage }, false, 'createOrder/FAILED');
        } finally {
            set({ isLoadingOffer: false }, false, 'createOrder/FINISH');
        }
    }
});

const useOfferStore = create<IOfferStore>()(
    immer(
        devtools(
            OfferStore,
            {
                name: "OfferStore",
            }
        )
    )
);

export const useOfferForm = () => useOfferStore(state => state.offerForm);
export const useIsLoadingOffer = () => useOfferStore(state => state.isLoadingOffer);

export const handleOnChangeOfferField = <K extends keyof Offer>(field: K, value: Offer[K]) =>
    useOfferStore.getState().handleOnChangeOfferField(field, value);
export const createOrder = (cart: ProductCart[]) =>
    useOfferStore.getState().createOrder(cart);