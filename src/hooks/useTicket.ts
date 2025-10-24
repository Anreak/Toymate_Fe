import { useAxiosInstance } from "./useAxiosInstance.tsx";
import type { AxiosError, AxiosResponse } from "axios";
import type { ISupportTicketResponse, ISupportTicketDetailsResponse } from "../types/support-ticket.type.ts";
import { useCallback, useState } from "react";
import { getErrorMessage } from "../utils/helpers.ts";
// import { notification } from "antd";

export const useTicket = () => {
    const instance = useAxiosInstance()
    const [listTicket, setListTicket] = useState<ISupportTicketResponse[]>([]);

    const getListTickets = useCallback(async () => {
        try {
            const response: AxiosResponse<ISupportTicketResponse[]> = await instance.get("/api/Supportticket")
            setListTicket(response.data)
        } catch (error) {
            getErrorMessage(error as AxiosError)
        }
    }, [instance])

    // const createticket = async (payload: ICreateSupportTicketRequest) => {
    //     try {
    //         await instance.post("/api/Supportticket", payload)
    //         notification.success({ message: "Tạo mã giảm giá thành công!" });
    //     } catch (error) {
    //         getErrorMessage(error as AxiosError)
    //     }
    // }

    const getTicketById = useCallback(async (id: number) => {
        try {
            const response: AxiosResponse<ISupportTicketDetailsResponse> = await instance.get(`/api/Supportticket/${id}`)
            return response.data.data;
        } catch (error) {
            getErrorMessage(error as AxiosError)
            return null
        }
    }, [instance])

    return {
        listTicket,
        getListTickets,
        // createticket,
        getTicketById
    }
}