import { useAxiosInstance } from "./useAxiosInstance.tsx";
import { useState, useCallback } from "react";
import type { IGetAllSellersResponse, ISellerData,ISellerDetailInfo, IVerificationRequestResponse,ISellerDetailInfoResponse } from "../types/seller.type.ts";
import { getErrorMessage } from '../utils/helpers';
import type { AxiosError, AxiosResponse } from 'axios';
import { notification } from "antd";

export const useStaff = () => {
    const instance = useAxiosInstance();
    const [sellers, setSellers] = useState<ISellerData[]>([]);
    const [sellerDetail, setSellerDetail] = useState<ISellerDetailInfo | null>(null);
    const [frontUrl,setFrontUrl ] = useState<string | null>(null);
    const [backUrl,setBackUrl ] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [totalItems, setTotalItems] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const getAllSellers = useCallback(
        async (pageNumber: number = 1, pageSize: number = 10, getPendingVerified?: boolean) => {
            setLoading(true);
            try {
                const params: any = {
                    pageNumber,
                    pageSize,
                };
                
                if (getPendingVerified !== undefined) {
                    params.getPendingVerified = getPendingVerified;
                }

                const response: AxiosResponse<IGetAllSellersResponse> = await instance.get(
                    "/api/Seller/all",
                    { params }
                );

                setSellers(response.data.data);
                setTotalItems(response.data.totalItems);
                setTotalPages(response.data.totalPages);
                setCurrentPage(response.data.currentPage);
            } catch (error) {
                getErrorMessage(error as AxiosError);
            } finally {
                setLoading(false);
            }
        },
        [instance]
    );

    const getVerifyImage = useCallback(
        async (fileName: string) => {
            try {
                const response = await instance.get(`/api/Seller/verify-images`, {
                    params: { fileName },
                    responseType: 'blob'
                });
                
                // Tạo URL từ Blob để hiển thị ảnh
                const imageUrl = URL.createObjectURL(response.data);
                return imageUrl;
            } catch (error) {
                getErrorMessage(error as AxiosError);
                return null;
            }
        },
        [instance]
    );

    const getSellerDetail = useCallback(
        async (sellerId: string) => {
            setLoading(true);
            try {
                const response: AxiosResponse<ISellerDetailInfoResponse> = await instance.get(`/api/Seller/${sellerId}/detailed`)
                if (response.data.data) {
                    setSellerDetail(response.data.data);
                }
            } catch (error) {
                getErrorMessage(error as AxiosError);
            } finally {
                setLoading(false);
            }
        },
        [instance]
    );

    const getSellerVerificationRequest = useCallback(
        async (sellerId: string) => {
            setLoading(true);
            try {
                const response: AxiosResponse<IVerificationRequestResponse> = await instance.get(`/api/Seller/${sellerId}/verification-request`)
                const frontFileName = response.data.data?.citizenIdFrontUrl;
                const backFileName = response.data.data?.citizenIdBackUrl;

                if (frontFileName) {
                    const frontImageUrl = await getVerifyImage(frontFileName);
                    setFrontUrl(frontImageUrl);
                }
                
                if (backFileName) {
                    const backImageUrl = await getVerifyImage(backFileName);
                    setBackUrl(backImageUrl);
                }
            } catch (error) {
                getErrorMessage(error as AxiosError);
            } finally {
                setLoading(false);
            }
        },
        [instance, getVerifyImage]
    );

    const updateSellerVerificationRequest = useCallback(
        async (sellerId: string, state: number) => {
            setLoading(true);
            try {
                await instance.put(`/api/Seller/${sellerId}/verify?state=${state}`, {});
                notification.success({
                    message: `Cập nhật trạng thái Seller thành công!`
                });
                
                return true;
            } catch (error) {
                getErrorMessage(error as AxiosError);
                return false;
            } finally {
                setLoading(false);
            }
        },
        [instance]
    );
    

    return {
        sellers,
        loading,
        totalItems,
        totalPages,
        currentPage,
        getAllSellers,
        getSellerDetail,
        sellerDetail,
        getSellerVerificationRequest,
        frontUrl,
        backUrl,
        getVerifyImage,
        updateSellerVerificationRequest,
    };
};
