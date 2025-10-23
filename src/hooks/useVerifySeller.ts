import { useAxiosInstance } from "./useAxiosInstance.tsx";
import type { AxiosError, AxiosResponse } from "axios";
import type { IVerifySellerResponse } from "../types/verifySeller.type.ts";
import { useCallback, useState } from "react";
import { getErrorMessage } from "../utils/helpers.ts";

export const useVerifySeller = () => {
    const instance = useAxiosInstance()
    const [listVerifySeller, setListVerifySeller] = useState<IVerifySellerResponse[]>([]);

    const getListVerifySeller = useCallback(async () => {
        try {
            const response: AxiosResponse<IVerifySellerResponse[]> = await instance.get("/api/Seller/all")
            setListVerifySeller(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    return { listVerifySeller, getListVerifySeller }
}