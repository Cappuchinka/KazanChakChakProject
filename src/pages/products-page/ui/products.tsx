'use client'
import {
    useEffect
} from "react";
import {
    getProductsList,
    useProducts
} from "@features/product";
import {
    getDelivery,
    useDelivery
} from "@features/deliveries";
import ProductCard from "@widgets/product-card";

const ProductPage = () => {

    const products = useProducts();
    const delivery = useDelivery();

    useEffect(() => {
        void getProductsList();
        void getDelivery();
    }, []);

    return (
        <div
            className="flex flex-wrap gap-4"
        >
            {products?.map((product, index) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    disabledCart={delivery?.status !== 'open'}
                />
            ))}
        </div>
    );
};

export default ProductPage;
