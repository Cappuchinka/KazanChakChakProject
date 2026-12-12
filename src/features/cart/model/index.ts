export {
    type ICartState,
    type ICartActions,
    type ICartStore,
    CartInitialState
} from './cart.model.ts';

export {
    useCart,
    useTotalPrice,
    addToCart,
    increaseQuantity,
    reduceQuantity,
    clearCart
} from './cart.store.ts';

