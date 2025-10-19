import { useAxiosInstance } from "./useAxiosInstance.tsx";
import type { AxiosError, AxiosResponse } from "axios";
import type { IBlacklistedentryResponse } from "../types/blacklistedentry.type.ts";
import { useCallback, useState } from "react";
import { getErrorMessage } from "../utils/helpers.ts";
import { notification } from "antd";

export const useBlacklistedentry = () => {
    const instance = useAxiosInstance()
    const [listBlacklistedentry, setListBlacklistedentry] = useState<IBlacklistedentryResponse[]>([]);

    const getListBlacklistedentry = useCallback(async () => {
        try {
            const response: AxiosResponse<IBlacklistedentryResponse[]> = await instance.get("/api/Blacklistedentry")
            setListBlacklistedentry(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const deleteCategory = async (id: number) => {
        try {
            await instance.delete(`/api/Blacklistedentry/${id}`)
            notification.success({ message: "Xoá entry thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    return { listBlacklistedentry, getListBlacklistedentry, deleteCategory }
}