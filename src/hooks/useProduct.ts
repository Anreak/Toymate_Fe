import {useCallback, useState} from 'react';
import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {IProductSummary} from "../types/product.type.ts";
import type {AxiosError, AxiosResponse} from 'axios';
import {getErrorMessage} from '../utils/helpers';

export const useProducts = () => {
    const instance = useAxiosInstance();
    const [products, setProducts] = useState<IProductSummary[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const getListProducts = useCallback(async (payload: { categoryId?: number, collectionId?: number[] }) => {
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

    const getProductById = useCallback(async (id: number): Promise<IProductSummary | null> => {
        try {
            const response: AxiosResponse<IProductSummary> = await instance.get(`/api/Product/GetById/${id}`);
            return response.data;
        } catch (err) {
            getErrorMessage(err as AxiosError);
            return null;
        }
    }, [instance]);

    return {
        products,
        loading,
        getListProducts,
        getProductById,
    };
};