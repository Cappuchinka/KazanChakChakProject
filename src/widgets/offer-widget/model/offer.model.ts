import { Offer } from "@entities/offer";
import { ProductCart } from "@entities/cart";

export interface IOfferState {
    offerForm: Offer | null;
    errorMessage: string | null;
    isLoadingOffer: boolean;
}

export interface IOfferActions {
    handleOnChangeOfferField: <K extends keyof Offer>(field: K, value: Offer[K]) => void;
    createOrder: (cart: ProductCart[]) => Promise<void>;
}

export interface IOfferStore extends IOfferState, IOfferActions {}

export const OfferInitialState: IOfferState = {
    offerForm: null,
    errorMessage: null,
    isLoadingOffer: false,
};
