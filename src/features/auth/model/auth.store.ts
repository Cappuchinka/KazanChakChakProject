import {create, StateCreator} from "zustand";
import {AuthFormData, AuthFormSchema, AuthInitialState, authWithEmail, IAuthStore} from "@features/auth";
import {immer} from "zustand/middleware/immer";
import {devtools} from "zustand/middleware";

const AuthStore: StateCreator<IAuthStore,
    [
        ['zustand/immer', never],
        ['zustand/devtools', never]
    ]
> = (set, get) => ({
    ...AuthInitialState,
    setField: (field, value) => {
        set((state) => {
            (state[field] as AuthFormData[typeof field]) = value;
        });
    },
    authUser: async (onSuccess) => {
        const {email, password} = get();

        const validation = AuthFormSchema.safeParse({
            email,
            password,
        });

        if (!validation.success) {
            return false;
        }

        set((state) => {
            state.isLoading = true;
        });

        try {
            const resp = await authWithEmail({
                email: validation.data.email,
                password: validation.data.password,
            });

            if (onSuccess) {
                onSuccess();
            }
            return true;
        } catch (err: unknown) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Произошла ошибка при входе в профиль";
            console.error(message);
            return false;
        } finally {
            set((state) => {
                state.isLoading = false;
            })
        }
    },
});

const useAuthStore = create<IAuthStore>()(
    immer(
        devtools(
            AuthStore,
            {
                name: 'AuthStore'
            }
        )
    )
);

export const useEmail = () => useAuthStore((state) => state.email);
export const usePassword = () => useAuthStore((state) => state.password);

export const handleOnChangeField = <K extends keyof AuthFormData>(
    field: K,
    value: AuthFormData[K]
): void => useAuthStore.getState().setField(field, value);

export const handleOnClickAuth = (onSuccess?: () => void): Promise<boolean> => useAuthStore.getState().authUser(onSuccess);