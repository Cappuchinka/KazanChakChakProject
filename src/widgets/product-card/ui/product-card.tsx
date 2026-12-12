'use client'
import {
    Card,
    Image,
    Button,
    Typography
} from 'antd';
import {
    MoreOutlined
} from "@ant-design/icons";
import {
    geekblue
} from '@ant-design/colors';
import type {
    Product
} from "@entities/product";
import {
    useCart,
    addToCart,
    increaseQuantity,
    reduceQuantity
} from "@features/cart";
import {ProductCart} from "@entities/cart";

export interface ProductCardProps {
    key?: string | number;
    product: Product;
    isAdmin?: boolean;
    disabledCart?: boolean;
}

const ProductCard = ({
    key,
    product,
    isAdmin,
    disabledCart = false,
}: ProductCardProps) => {
    const { Title, Text } = Typography;

    const bgg = geekblue[0];
    const disabledBgg = 'rgba(0, 0, 0, 0.04)';

    const cart = useCart();

    return (
        <Card
            style={{
                minWidth: '300px'
            }}
        >
            <div
                className="flex flex-col"
            >
                {product.image_url && (
                    <div
                        className="flex justify-center"
                    >
                        <Image
                            alt="Image"
                            width={256}
                            height={256}
                            preview={false}
                            src={product.image_url}
                        />
                    </div>
                )}

                <div
                    className="flex flex-row justify-between mt-2 items-center"
                >
                    <Title
                        level={4}
                        className="w-48 truncate"
                        title={product.name}
                    >
                        {product.name}
                    </Title>

                    {isAdmin && (
                        <Button
                            size="large"
                            variant="text"
                        >
                            <MoreOutlined />
                        </Button>
                    )}
                </div>

                <Text
                    type="secondary"
                >
                    {product.weight} г.
                </Text>

                <Title
                    level={5}
                >
                    {product.price} ₽
                </Title>

                {!isAdmin && (
                    <>
                        {!cart || !cart.find((cartItem: ProductCart) => cartItem.id === product.id) ? (
                            <Button
                                variant="solid"
                                size="large"
                                color="blue"
                                disabled={disabledCart}
                                onClick={() => {
                                    addToCart(product);
                                }}
                            >
                                В корзину
                            </Button>
                        ) : (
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

                                <Text>
                                    {cart.find((cartItem: ProductCart) => cartItem.id === product.id)?.quantity}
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
                        )}
                    </>
                )}
            </div>
        </Card>
    );
};

export default ProductCard;
