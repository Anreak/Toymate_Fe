import {useState} from 'react';
import {useAxiosInstance} from "./useAxiosInstance";
import {getErrorMessage} from "../utils/helpers";
import type {AxiosError} from "axios";


export const useFile = () => {
    const instance = useAxiosInstance();
    const [isUploading, setIsUploading] = useState(false);

    const uploadBackVerificationRequestFile = async (file: File) => {
        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        try {
            await instance.post(
                "/api/Seller/upload",
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
        } catch (error) {
            getErrorMessage(error as AxiosError);
            throw error;
        } finally {
            setIsUploading(false);
        }
    };

    const uploadFrontVerificationRequestFile = async (file: File) => {
        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        try {
            await instance.post(
                "/api/Seller/upload?front=true",
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
        } catch (error) {
            getErrorMessage(error as AxiosError);
            throw error;
        } finally {
            setIsUploading(false);
        }
    };

    const uploadProductImage = async (file: File, productId: string) => {
        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        try {
            await instance.post(
                `/api/Product/upload/${productId}`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
        } catch (error) {
            getErrorMessage(error as AxiosError);
            throw error;
        } finally {
            setIsUploading(false);
        }
    };

    const deleteProductImage = async(id: number) =>{
        try {
            await instance.delete(`/api/Product/upload/${id}`);
        } catch (error) {
            getErrorMessage(error as AxiosError);
            throw error;
        }
    }

    return {uploadFrontVerificationRequestFile, uploadBackVerificationRequestFile, isUploading, uploadProductImage, deleteProductImage};
};