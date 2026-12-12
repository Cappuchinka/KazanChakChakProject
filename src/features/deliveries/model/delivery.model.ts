import { Delivery, DeliveryForm } from "@entities/delivery";

export interface IDeliveryState {
    delivery: Delivery | null;
    deliveryForm: DeliveryForm | null;
    deliveryError: string | null;
    isLoadingGetDelivery: boolean;
    isLoadingSetDate: boolean;
    isLoadingCloseDelivery: boolean;
    isLoadingCompleteDelivery: boolean;
}

export interface IDeliveryActions {
    handleOnChangeField: <K extends keyof DeliveryForm>(key: K, value: DeliveryForm[K]) => void;
    getDelivery: () => Promise<void>;
    addNewDelivery: () => Promise<void>;
    closeDelivery: () => Promise<void>;
    completeDelivery: () => Promise<void>;
}

export interface IDeliveryStore extends IDeliveryState, IDeliveryActions {}

export const DeliveryInitialState: IDeliveryState = {
    delivery: null,
    deliveryForm: null,
    deliveryError: null,
    isLoadingGetDelivery: false,
    isLoadingSetDate: false,
    isLoadingCloseDelivery: false,
    isLoadingCompleteDelivery: false,
};

