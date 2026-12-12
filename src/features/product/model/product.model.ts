import {
    Product, ProductForm
} from "@entities/product";

export interface IProductState {
    products: Product[] | null;
    productsError: string | null;
    isLoadingProductList: boolean;

    productForm: ProductForm | null;
    imageFile: File | null;

    isOpenAddEditModal: boolean;
    isOpenInfoModal: boolean;

    isLoadingSubmit: boolean;
}

export interface IProductActions {
    getProducts: () => Promise<void>;
    handleOnChangeFieldForm: <K extends keyof ProductForm>(key: K, value: ProductForm[K]) => void;
    handleOnChangeImage: (file: File | null) => void;
    onClickOpenAddEditModal: () => void;
    onClickOpenInfoModal: () => void;
    onClickCloseAddEditModal: () => void;
    onClickCloseInfoModal: () => void;
    addProduct: () => Promise<void>;
}

export interface IProductStore extends IProductState, IProductActions {}

export const ProductInitialState: IProductState = {
    products: null,
    productsError: null,
    isLoadingProductList: false,

    productForm: null,
    imageFile: null,

    isOpenAddEditModal: false,
    isOpenInfoModal: false,

    isLoadingSubmit: false,
};

