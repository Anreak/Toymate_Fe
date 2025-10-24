import { useCallback, useState } from 'react';
import { useAxiosInstance } from './useAxiosInstance';
import { getErrorMessage } from '../utils/helpers';
import type { AxiosError } from 'axios';
import type { ICreateSupportTicketRequest } from "../types/support-ticket.type.ts";

export const useSupportTicket = () => {
    const instance = useAxiosInstance();
    const [isCreating, setIsCreating] = useState(false);

    const createSupportTicket = useCallback(async (payload: ICreateSupportTicketRequest): Promise<boolean> => {
        setIsCreating(true);
        try {
            await instance.post('/api/Supportticket', payload);
            return true;
        } catch (error) {
            getErrorMessage(error as AxiosError);
            return false;
        } finally {
            setIsCreating(false);
        }
    }, [instance]);

    return {
        isCreating,
        createSupportTicket,
    };
};