'use client'
import { useRouter } from "next/navigation";
import { Button, Input, Typography } from "antd";
import { useEmail, usePassword, handleOnChangeField, handleOnClickAuth } from "@features/auth";

export const AuthPage = () => {
    const router = useRouter();
    const email = useEmail();
    const password = usePassword();
    const { Text } = Typography;

    return (
        <div
            className="flex flex-col items-center justify-center gap-4"
        >
            <div
                className="flex flex-col gap-1"
            >
                <Text>
                    E-mail
                </Text>

                <Input
                    value={email ?? ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        handleOnChangeField('email', e.target.value)
                    }}
                />
            </div>

            <div
                className="flex flex-col gap-1"
            >
                <Text>
                    Пароль
                </Text>

                <Input
                    type="password"
                    value={password ?? ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        handleOnChangeField('password', e.target.value)
                    }}
                />
            </div>

            <Button
                onClick={void handleOnClickAuth(() => {
                    router.push("/products");
                })}
            >
                Войти
            </Button>
        </div>
    );
};

export default AuthPage;
