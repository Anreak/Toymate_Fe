import { useAxiosInstance } from "./useAxiosInstance.tsx";
import type { AxiosError, AxiosResponse } from "axios";
import type { IBlacklistedentryResponse, IAddEntryRequest } from "../types/blacklistedentry.type.ts";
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

    const addNewEntry = async (payload: IAddEntryRequest) => {
        try {
            await instance.post("/api/Blacklistedentry", payload)
            notification.success({ message: "Thêm Entry thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const deleteEntry = async (id: number) => {
        try {
            await instance.delete(`/api/Blacklistedentry/${id}`)
            notification.success({ message: "Xoá entry thành công!" });
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    return { listBlacklistedentry, getListBlacklistedentry, deleteEntry, addNewEntry }
}