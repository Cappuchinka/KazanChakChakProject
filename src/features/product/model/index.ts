export type {
    IProductState,
    IProductActions,
    IProductStore
} from './product.model.ts';

export {
    ProductInitialState
} from './product.model.ts';

export {
    useProducts,
    useProductsError,
    useIsLoadingProductList,
    getProductsList,

    useProductForm,
    useIsOpenAddEditModal,
    useIsLoadingSubmit,
    handleOnClickOpenAddEditModal,
    handleOnClickCloseAddEditModal,
    handleOnChangeFieldForm,
    handleOnChangeImage,
    addProduct,
} from './product.store.ts';