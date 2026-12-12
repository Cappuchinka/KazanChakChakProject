import { PostgrestSingleResponse } from "@supabase/postgrest-js";
import {Product, ProductForm} from "@entities/product";
import { getSupabase } from "@shared/api";

export const getProductsFilter = async (): Promise<PostgrestSingleResponse<Product[]>> => {
    const supabase = getSupabase();

    return supabase.from('products').select();
};

const PRODUCTS_IMAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_PRODUCTS_BUCKET;

export const uploadCharacterImage = async (file: File): Promise<string> => {
    if (!PRODUCTS_IMAGE_BUCKET) return 'URL_BUCKET_ERROR';

    const allowedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedImageTypes.includes(file.type)) {
        throw new Error("Поддерживаются изображения в форматах JPEG, PNG, WebP и GIF.");
    }
    if (file.size > 5 * 1024 * 1024) {
        throw new Error("Размер изображения не должен превышать 5 МБ.");
    }

    const supabase = getSupabase();
    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const filePath = `${safeFileName}`;
    const { data, error } = await supabase.storage
        .from(PRODUCTS_IMAGE_BUCKET)
        .upload(filePath, file, { contentType: file.type, upsert: false });

    if (error) throw error;

    return supabase.storage
        .from(PRODUCTS_IMAGE_BUCKET)
        .getPublicUrl(data.path).data.publicUrl;
};

export const addNewProduct = async (form: ProductForm): Promise<PostgrestSingleResponse<Product>> => {
    const supabase = getSupabase();

    return supabase
        .from("products")
        .insert({
            name: form.name ?? '',
            weight: form.weight ?? 0,
            description: form.description,
            price: form.price ?? 0,
            image_url: form.image_url,
            product_url: form.product_url,
        })
        .select()
        .single();
}
