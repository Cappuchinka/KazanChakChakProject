import type { Product } from "@entities/product";
import type { ProductCart } from "@entities/cart";

export interface ICartState {
    cart: ProductCart[] | null;
    totalPrice: number | null;
}

export interface ICartActions {
    addToCart(product: Product): void;
    increaseQuantity(product: Product | ProductCart): void;
    reduceQuantity(product: Product | ProductCart): void;
    clearCart(): void;
}

export interface ICartStore extends ICartState, ICartActions {}

export const CartInitialState: ICartState = {
    cart: null,
    totalPrice: null,
}