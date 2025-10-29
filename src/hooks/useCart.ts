import {useAxiosInstance} from "./useAxiosInstance.tsx";
import {useCallback, useState} from "react";
import type {IAddToCartRequest, ICartItem, IUpdateCartRequest} from "../types/cart.type.ts";
import {getErrorMessage} from "../utils/helpers.ts";
import type {AxiosError, AxiosResponse} from "axios";
import {useDispatch} from "react-redux";
import {initCart} from "../store/reducers/cart.ts";

export const useCart = () => {
    const instance = useAxiosInstance();
    const dispatch = useDispatch();
    const [cart, setCart] = useState<ICartItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const getCart = useCallback(async () => {
        setIsLoading(true);
        try {
            const response: AxiosResponse<{ data: ICartItem[] }> = await instance.get("/api/Shoppingcart");
            setCart(response.data.data);
            dispatch(initCart(response.data.data || []));
        } catch (error) {
            getErrorMessage(error as AxiosError);
        } finally {
            setIsLoading(false);
        }
    }, [dispatch, instance]);

    const updateCart = useCallback(async (payload: IUpdateCartRequest) => {
        setIsLoading(true);
        try {
            await instance.put("/api/Shoppingcart", payload);
            await getCart();
        } catch (error) {
            getErrorMessage(error as AxiosError);
        } finally {
            setIsLoading(false);
        }
    }, [getCart, instance]);

    const addToCart = useCallback(async (payload: IAddToCartRequest) => {
        setIsLoading(true);
        try {
            await instance.post("/api/Shoppingcart", payload);
            await getCart();
        } catch (error) {
            console.log(error);
            await updateCart(payload);
        } finally {
            setIsLoading(false);
        }
    }, [getCart, instance, updateCart]);


    return {cart, isLoading, getCart, addToCart, updateCart};
};
