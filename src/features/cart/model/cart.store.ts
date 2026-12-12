import {
    create,
    StateCreator
} from "zustand";
import {
    persist,
    devtools,
    createJSONStorage
} from "zustand/middleware";
import {
    immer
} from "zustand/middleware/immer";
import {
    ProductCart
} from "@entities/cart";
import {
    Product
} from "@entities/product";
import {
    type ICartState,
    type ICartStore,
    CartInitialState
} from "@features/cart";

const calculateTotal = (cart: ProductCart[]) =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

const CartStore: StateCreator<
    ICartStore,
    [
        ['zustand/immer', never],
        ['zustand/devtools', never],
        ['zustand/persist', unknown]
    ]
> = set => ({
    ...CartInitialState,
    addToCart: (product: Product) => {
        set(state => {
            if (state.cart) {
                state.cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    weight: product.weight,
                    image_url: product.image_url,
                    quantity: 1
                });
                state.totalPrice = calculateTotal(state.cart);
            } else {
                state.cart = [{
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    weight: product.weight,
                    image_url: product.image_url,
                    quantity: 1
                }];
                state.totalPrice = product.price;
            }
        }, false, 'addToCart');
    },
    increaseQuantity: (product: Product | ProductCart) => {
        set(state => {
            if (!state.cart) return;
            state.cart = state.cart.map((cartItem: ProductCart) =>
                cartItem.id === product.id
                    ? { ...cartItem, quantity: cartItem.quantity + 1 }
                    : cartItem
            );
            state.totalPrice = calculateTotal(state.cart);
        }, false, 'increaseQuantity');
    },
    reduceQuantity: (product: Product | ProductCart)=> {
        set(state => {
            if (!state.cart) return ;
            state.cart = state.cart.flatMap((cartItem: ProductCart) => {
                if (cartItem.id !== product.id) return cartItem;

                return cartItem.quantity > 1
                    ? { ...cartItem, quantity: cartItem.quantity - 1 }
                    : [];
            });
            state.totalPrice = calculateTotal(state.cart);
        }, false, 'reduceQuantity');
    },
    clearCart: () => {
        set(state => {
            state.cart = null;
            state.totalPrice = null;
        }, false, 'clearCart');
    }
});

const useCartStore = create<ICartStore>()(
    immer(
        devtools(
            persist(
                CartStore,
                {
                    name: "CartStore",
                    storage: createJSONStorage(() => localStorage),
                    partialize: (state: ICartState) => ({
                        cart: state.cart,
                        totalPrice: state.totalPrice
                    }),
                }
            )
        )
    )
);

export const useCart = () => useCartStore((state: ICartState) => state.cart);
export const useTotalPrice = () => useCartStore((state: ICartState) => state.totalPrice);

export const addToCart = (product: Product)=> useCartStore.getState().addToCart(product);
export const increaseQuantity = (product: Product | ProductCart)=> useCartStore.getState().increaseQuantity(product);
export const reduceQuantity = (product: Product | ProductCart)=> useCartStore.getState().reduceQuantity(product);
export const clearCart = ()=> useCartStore.getState().clearCart();
