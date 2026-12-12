import { z } from "zod";

export const AuthFormSchema = z
    .object({
        email: z
            .email(),
        password: z
            .string(),
    });

export type AuthFormData = z.infer<typeof AuthFormSchema>;

export interface AuthCredentialsDto {
    email: string;
    password: string;
}

export interface IAuthState {
    email: string | null;
    password: string | null;
    isLoading: boolean;
}

export interface IAuthActions {
    setField: <K extends keyof AuthFormData>(field: K, value: AuthFormData[K]) => void;
    authUser: (onSuccess?: () => void) => Promise<boolean>;
}

export type IAuthStore = IAuthState & IAuthActions;

export const AuthInitialState = {
    email: "",
    password: "",
    isLoading: false,
}