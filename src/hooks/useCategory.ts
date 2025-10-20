import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {AxiosError, AxiosResponse} from "axios";
import type {ICategoryResponse, ICreateCategoryRequest, IUpdateCategoryRequest} from "../types/category.type.ts";
import {useCallback, useState} from "react";
import {getErrorMessage} from "../utils/helpers.ts";
import {notification} from "antd";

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
            notification.success({message: "Tạo danh mục thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const updateCategory = async (payload: IUpdateCategoryRequest) => {
        try {
            await instance.put("/api/Category", payload)
            notification.success({message: "Cập nhật danh mục thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const deleteCategory = async (id: number) => {
        try {
            await instance.delete(`/api/Category/${id}`)
            notification.success({message: "Xoá danh mục thành công!"});
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }

    const getCategoryById = useCallback(async (id: number): Promise<ICategoryResponse | null> => {
        try {
            const response: AxiosResponse<ICategoryResponse> = await instance.get(`/api/Category/${id}`)
            return response.data
        } catch (error) {
            getErrorMessage(error as AxiosError)
            return null
        }
    }, [instance])

    return {listCategories, getListCategories, createCategory, updateCategory, deleteCategory, getCategoryById}
}