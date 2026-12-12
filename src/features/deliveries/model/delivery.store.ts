import {create, StateCreator} from "zustand";
import {
    makeNewDelivery,
    DeliveryInitialState,
    IDeliveryStore,
    getCurrentDelivery,
    closePurchaseRequest, completedPurchaseRequest
} from "@features/deliveries";
import {immer} from "zustand/middleware/immer";
import {devtools} from "zustand/middleware";
import {DeliveryForm} from "@entities/delivery";
import dayjs from "dayjs";
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.locale('ru');
dayjs.extend(utc);
dayjs.extend(timezone);

const MSK_TZ = 'Europe/Moscow';

const DeliveryStore: StateCreator<
    IDeliveryStore,
    [
        ['zustand/immer', never],
        ['zustand/devtools', never]
    ]
> = (set, get) => ({
    ...DeliveryInitialState,
    handleOnChangeField: <K extends keyof DeliveryForm>(key: K, value: DeliveryForm[K]) => {
        set(state => {
            if (state.deliveryForm) {
                state.deliveryForm = {
                    ...state.deliveryForm,
                    [key]: value,
                }
            } else {
                state.deliveryForm = {
                    [key]: value,
                }
            }
        }, false, `handleOnChangeFieldDelivery_${key}`);
    },
    getDelivery: async () => {
        set({ isLoadingGetDelivery: true }, false, 'getDelivery/START');

        try {
            const response = await getCurrentDelivery();
            if (response.error) throw new Error(response.error.message);

            set({ delivery: response.data }, false, 'getDelivery/SUCCESS');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Не удалось добавить товар.';
            set({ deliveryError: errorMessage }, false, 'addNewDelivery/FAILED');
        } finally {
            set({ isLoadingGetDelivery: false }, false, 'getDelivery/FINISH');
        }
    },
    addNewDelivery: async () => {
        set({ isLoadingSetDate: true }, false, 'addNewDelivery/START');
        const state = get();
        const form = state.deliveryForm;
        if (!form) return;

        console.debug(form.deadline_date);

        try {
            const baseDate = form.deadline_date
                ? dayjs(form.deadline_date).format('YYYY-MM-DD')
                : dayjs().tz(MSK_TZ).format('YYYY-MM-DD');

            const mskDeadline = dayjs
                .tz(baseDate, MSK_TZ)
                .endOf('day')
                .format('YYYY-MM-DDTHH:mm:ssZ');

            const payload: DeliveryForm = {
                ...form,
                status: 'open',
                deadline_date: mskDeadline,
            };

            const response = await makeNewDelivery(payload);
            if (response.error) throw new Error(response.error.message);
            set({ delivery: response.data, deliveryError: null }, false, 'addNewDelivery/SUCCESS');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Не удалось добавить новую доставку.';
            set({ deliveryError: errorMessage }, false, 'addNewDelivery/FAILED');
        } finally {
            set({ isLoadingSetDate: false }, false, 'addNewDelivery/FINISH');
        }
    },
    closeDelivery: async () => {
        set({ isLoadingCloseDelivery: true }, false, 'closeDelivery/START');

        try {
            const response = await closePurchaseRequest();
            if (response.error) throw new Error(response.error.message);
            set({ delivery: response.data, deliveryError: null }, false, 'closeDelivery/SUCCESS');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Не удалось закрыть приём заявок.';
            set({ deliveryError: errorMessage }, false, 'closeDelivery/FAILED');
        } finally {
            set({ isLoadingCloseDelivery: false }, false, 'closeDelivery/FINISH');
        }
    },
    completeDelivery: async () => {
        set({ isLoadingCompleteDelivery: true }, false, 'completeDelivery/START');

        try {
            const response = await completedPurchaseRequest();
            if (response.error) throw new Error(response.error.message);
            set({ delivery: response.data, deliveryError: null }, false, 'completeDelivery/SUCCESS');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Не завершить доставку';
            set({ deliveryError: errorMessage }, false, 'completeDelivery/FAILED');
        } finally {
            set({ isLoadingCompleteDelivery: false }, false, 'completeDelivery/FINISH');
        }
    }
});

const useDeliveryStore = create<IDeliveryStore>()(
    immer(
        devtools(
            DeliveryStore,
            {
                name: "DeliveryStore",
            }
        )
    )
);

export const useDelivery = () =>
    useDeliveryStore(state => state.delivery);

export const useDeliveryForm = () =>
    useDeliveryStore(state => state.deliveryForm);

export const useIsLoadingSetDate = () =>
    useDeliveryStore(state => state.isLoadingSetDate);

export const useIsLoadingGetDelivery = () =>
    useDeliveryStore(state => state.isLoadingGetDelivery);

export const useIsLoadingCloseDelivery = () =>
    useDeliveryStore(state => state.isLoadingCloseDelivery);

export const useIsLoadingCompleteDelivery = () =>
    useDeliveryStore(state => state.isLoadingCompleteDelivery);

export const handleOnChangeField = <K extends keyof DeliveryForm>(key: K, value: DeliveryForm[K]) =>
    useDeliveryStore.getState().handleOnChangeField(key, value);

export const getDelivery = () =>
    useDeliveryStore.getState().getDelivery();

export const addNewDelivery = () =>
    useDeliveryStore.getState().addNewDelivery();

export const closeDelivery = () =>
    useDeliveryStore.getState().closeDelivery();

export const completeDelivery = () =>
    useDeliveryStore.getState().completeDelivery();