import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {AxiosError, AxiosResponse} from "axios";
import type {ICategoryResponse, ICreateCategoryRequest} from "../types/category.type.ts";
import {useCallback, useState} from "react";
import {getErrorMessage} from "../utils/helpers.ts";

export const useCategory = () => {
    const instance = useAxiosInstance()
    const [listCategories, setListCategories] = useState<ICategoryResponse[]>([]);

    const getListCategories = useCallback(async () => {
        try {
            const response: AxiosResponse<ICategoryResponse[]> = await instance.get("/api/Category")
            setListCategories(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    const createCategory = async (payload: ICreateCategoryRequest) => {
        try {
            await instance.post("/api/Category", payload)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    return {listCategories, getListCategories, createCategory}
}