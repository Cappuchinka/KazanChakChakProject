'use client'
import {
    Button,
    Card,
    Image,
    Typography
} from "antd";
import {
    geekblue
} from "@ant-design/colors";
import {
    ProductCart
} from "@entities/cart";
import {
    increaseQuantity,
    reduceQuantity
} from "@features/cart";

export interface ProductCartCardProps {
    key?: string | number;
    product: ProductCart,
    disabledCart?: boolean;
}

export const ProductCartCard = ({
    key,
    product,
    disabledCart = false,
}: ProductCartCardProps) => {

    const {
        Title,
        Text
    } = Typography;

    const bgg = geekblue[0];
    const disabledBgg = 'rgba(0, 0, 0, 0.04)';

    return (
        <Card
            className="max-w-[750px]"
        >
            <div
                className="flex flex-row gap-8"
            >
                {product.image_url && (
                    <div>
                        <Image
                            alt={product.name}
                            width={192}
                            height={192}
                            preview={false}
                            src={product.image_url}
                        />
                    </div>
                )}

                <div
                    className="flex flex-col w-full"
                >
                    <Title
                        level={3}
                        style={{
                            marginBottom: 'unset'
                        }}
                    >
                        {product.name}
                    </Title>


                    <Title
                        type="secondary"
                        level={5}
                    >
                        {product.weight} г.
                    </Title>
                </div>

                <div
                    className="flex flex-col"
                >
                    <Title
                        level={3}
                        style={{
                            marginBottom: 'unset'
                        }}
                    >
                        {product.price * product.quantity} ₽
                    </Title>

                    <Text
                        type="secondary"
                        className="mb-4"
                    >
                        {product.price} ₽
                    </Text>

                    <div
                        className={`flex flex-row justify-between items-center rounded-[6px]`}
                        style={{
                            backgroundColor: !disabledCart ? bgg : disabledBgg
                        }}
                    >
                        <Button
                            size="large"
                            color="geekblue"
                            variant="filled"
                            disabled={disabledCart}
                            onClick={() => {
                                reduceQuantity(product);
                            }}
                        >
                            -
                        </Button>

                        <Text
                            className="px-2"
                        >
                            {product.quantity}
                        </Text>

                        <Button
                            size="large"
                            color="geekblue"
                            variant="filled"
                            disabled={disabledCart}
                            onClick={() => {
                                increaseQuantity(product);
                            }}
                        >
                            +
                        </Button>
                    </div>

                </div>
            </div>
        </Card>
    );
};
