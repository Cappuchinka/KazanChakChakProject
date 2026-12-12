import {
    create,
    StateCreator
} from "zustand";
import {
    devtools
} from "zustand/middleware";
import {
    immer
} from "zustand/middleware/immer";

import {
    type IProductStore,
    getProductsFilter,
    ProductInitialState,
    uploadCharacterImage,
    addNewProduct
} from "@features/product";
import {ProductForm, ProductFormSchema} from "@entities/product";

const ProductsStore: StateCreator<
    IProductStore,
    [
        ['zustand/immer', never],
        ['zustand/devtools', never]
    ]
> = (set, get) => ({
    ...ProductInitialState,
    getProducts: async () => {
        set({ isLoadingProductList: true }, false, 'getProducts/START');

        try {
            const response = await getProductsFilter();

            if (response.error) throw new Error(response.error.message);

            set({ isLoadingProductList: false, products: response.data }, false, 'getProducts/SUCCESS');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Произошла неизвестная ошибка';
            set({ productsError: errorMessage }, false, 'fetchCharactersFilter/failed');
            console.error(err);
        } finally {
            set({ isLoadingProductList: false }, false, 'getProducts/FINISH');
        }
    },
    handleOnChangeFieldForm: <K extends keyof ProductForm>(key: K, value: ProductForm[K]) => {
        set(state => {

            state.productForm = {
                ...state.productForm,
                [key]: value,
            };
        }, false, `handleOnChangeForm/field_${key}`);
    },
    handleOnChangeImage: (file: File | null) => {
        set(state => {
            state.imageFile = file;
        }, false, 'handleOnChangeImage');
    },
    onClickOpenAddEditModal: () => {
        set({ isOpenAddEditModal: true }, false, 'openAddEditModal');
    },
    onClickOpenInfoModal: () => {
        set({ isOpenInfoModal: true }, false, 'openInfoModal');
    },
    onClickCloseAddEditModal: () => {
        set({ isOpenAddEditModal: false, productForm: null, imageFile: null }, false, 'closeAddEditModal');
    },
    onClickCloseInfoModal: () => {
        set({ isOpenInfoModal: false }, false, 'closeInfoModal');
    },
    addProduct: async () => {
        const state = get();
        let saved = false;

        set({ productsError: null }, false, 'addProduct/START');
        set({ isLoadingSubmit: true }, false, 'addProduct/LOADING');

        if (!state.imageFile) {
            set({ productsError: 'Загрузите изображение товара.' }, false, 'addProduct/missingImage');
            return;
        }

        try {
            const parsed = ProductFormSchema.omit({ image_url: true }).safeParse({
                ...state.productForm,
                hero_id: Number(state.productForm?.id),
            });

            if (!parsed.success) {
                throw new Error(parsed.error.message);
            }

            const imageUrl = await uploadCharacterImage(state.imageFile);
            const response = await addNewProduct({
                ...state.productForm,
                image_url: imageUrl
            })

            if (response.error) throw new Error(response.error.message);

            saved = true;

            await state.getProducts();
            set({ productsError: null }, false, 'addProduct/SUCCESS');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Не удалось добавить товар.';
            set({ productsError: errorMessage }, false, 'addProduct/FAILED');
        } finally {
            if (saved) get().onClickCloseAddEditModal();
            set({ isLoadingSubmit: false }, false, 'addProduct/FINISH');
        }
    }
});

const useProductStore = create<IProductStore>()(
    immer(
        devtools(
            ProductsStore,
            {
                name: "ProductStore",
            }
        )
    )
);

export const useProducts = () =>
    useProductStore((state: IProductStore) => state.products);
export const useProductsError = () =>
    useProductStore((state: IProductStore) => state.productsError);
export const useIsLoadingProductList = () =>
    useProductStore((state: IProductStore) => state.isLoadingProductList);


export const useProductForm = () =>
    useProductStore((state: IProductStore) => state.productForm);
export const useIsOpenAddEditModal = () =>
    useProductStore((state: IProductStore) => state.isOpenAddEditModal);
export const useIsLoadingSubmit = () =>
    useProductStore((state: IProductStore) => state.isLoadingSubmit);

export const getProductsList = () =>
    useProductStore.getState().getProducts();

export const handleOnClickOpenAddEditModal = () =>
    useProductStore.getState().onClickOpenAddEditModal();
export const handleOnClickCloseAddEditModal = () =>
    useProductStore.getState().onClickCloseAddEditModal();
export const handleOnChangeFieldForm = <K extends keyof ProductForm>(key: K, value: ProductForm[K]) =>
    useProductStore.getState().handleOnChangeFieldForm(key, value);
export const handleOnChangeImage = (file: File | null) =>
    useProductStore.getState().handleOnChangeImage(file);
export const addProduct = () =>
    useProductStore.getState().addProduct();