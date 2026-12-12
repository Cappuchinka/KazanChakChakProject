'use client'
import {
    Button,
    Card, Input,
    Typography
} from "antd";
import {
    useCart,
    useTotalPrice
} from "@features/cart";
import {
    useOfferForm,
    handleOnChangeOfferField, createOrder, useIsLoadingOffer
} from "@widgets/offer-widget";

export interface OfferWidgetProps {
    disabledCart?: boolean;
}

export const OfferWidget = ({
    disabledCart = false,
}: OfferWidgetProps) => {

    const totalPrice = useTotalPrice();

    const { Text } = Typography;

    const offerForm = useOfferForm();
    const isLoadingOffer = useIsLoadingOffer();
    const cart = useCart();

    return (
        <Card>
            <div
                className="flex flex-col gap-8"
            >
                <div
                    className="flex flex-row justify-between"
                >
                    <Text
                        strong
                        className="text-[32px]!"
                    >
                        Итого
                    </Text>

                    <Text
                        strong
                        className="text-[32px]! text-green-500!"
                    >
                        {totalPrice} ₽
                    </Text>
                </div>

                <div
                    className="flex flex-col gap-4"
                >
                    <Text>
                        Заполните форму ниже для формирования заказа
                    </Text>

                    <div
                        className="flex flex-col gap-0.5"
                    >
                        <Text>
                            ФИО
                        </Text>

                        <Input
                            value={offerForm?.customer_name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                handleOnChangeOfferField('customer_name', e.target.value)
                            }}
                            disabled={disabledCart}
                            placeholder="Например, Иванов И.И."
                        />
                    </div>

                    <div
                        className="flex flex-row w-full gap-4"
                    >
                        <div
                            className="flex flex-col w-full gap-0.5"
                        >
                            <Text>
                                Email
                            </Text>

                            <Input
                                value={offerForm?.email}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    handleOnChangeOfferField('email', e.target.value)
                                }}
                                disabled={disabledCart}
                                placeholder="mail@mail.ru"
                            />
                        </div>

                        <div
                            className="flex flex-col w-full gap-0.5"
                        >
                            <Text>
                                Номер телефона
                            </Text>

                            <Input
                                value={offerForm?.phone}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    handleOnChangeOfferField('phone', e.target.value)
                                }}
                                disabled={disabledCart}
                                placeholder="Последние 4 цифры"
                            />
                        </div>
                    </div>
                </div>

                <Button
                    type="primary"
                    disabled={disabledCart}
                    onClick={() => {
                        if (!cart || cart.length === 0) return;
                        void createOrder(cart);
                    }}
                    loading={isLoadingOffer}
                >
                    Оформить заказ
                </Button>
            </div>
        </Card>
    );
};
