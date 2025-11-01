import {useCallback, useState} from 'react';
import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {
    IProductDetailSummary,
    IProductDetailSummaryResponse,
    IProductResponse,
    IProductSummary
} from "../types/product.type.ts";
import type {AxiosError, AxiosResponse} from 'axios';
import {getErrorMessage} from '../utils/helpers';

export const useProducts = () => {
    const instance = useAxiosInstance();
    const [product, setProduct] = useState<IProductResponse | null>(null);
    const [products, setProducts] = useState<IProductSummary[]>([]);
    const [allProducts, setAllProducts] = useState<IProductDetailSummary[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const getListProducts = useCallback(async (payload: {
        categoryId?: number,
        collectionId?: number[],
        sellerId?: number
    }) => {
        setLoading(true);
        try {
            const response: AxiosResponse<IProductSummary[]> = await instance.get('/api/Product', {params: payload});
            setProducts(response.data);
        } catch (err) {
            getErrorMessage(err as AxiosError);
        } finally {
            setLoading(false);
        }
    }, [instance]);

    const getProductById = useCallback(async (id: number) => {
        try {
            const response: AxiosResponse<{
                data: IProductResponse
            }> = await instance.get(`/api/Product/GetById/${id}`);
            setProduct(response.data.data);
        } catch (err) {
            getErrorMessage(err as AxiosError);
            return null;
        }
    }, [instance]);

    const getProductDetailById = useCallback(async (id: number) => {
        try {
            const response: AxiosResponse<IProductDetailSummaryResponse> = await instance.get(`/api/Product/GetById/${id}`);
            return response.data.data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return null;
        }
    }, [instance]);

    const getAllProdcut = useCallback(async () => {
        try {
            const response: AxiosResponse<IProductDetailSummary[]> = await instance.get("/api/Product")
            setAllProducts(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const deleteProduct = async (id: number) => {
        try {
            await instance.delete(`/api/Product/${id}`)
            // notification.success({message: "Vô hiệu hoá sản phẩm thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    return {
        product,
        products,
        allProducts,
        loading,
        getListProducts,
        getProductById,
        getAllProdcut,
        getProductDetailById,
        deleteProduct
    };
};