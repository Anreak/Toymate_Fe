import { useAxiosInstance } from "./useAxiosInstance.tsx";
import type { AxiosError, AxiosResponse } from "axios";
import type { IOrderResponse } from "../types/order.type.ts";
import { useCallback, useState } from "react";
import { getErrorMessage } from "../utils/helpers.ts";

export const useOrder = () => {
    const instance = useAxiosInstance()
    const [listOrder, setListOrder] = useState<IOrderResponse[]>([]);

    const getListOrder = useCallback(async () => {
        try {
            const response: AxiosResponse<IOrderResponse[]> = await instance.get("/api/Order")
            setListOrder(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    return { listOrder, getListOrder }
}