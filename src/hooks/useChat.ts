import {useCallback, useState} from "react";
import {useAxiosInstance} from "./useAxiosInstance.tsx";
import type {AxiosError, AxiosResponse} from "axios";
import {getErrorMessage} from "../utils/helpers";
import type {IConversation, IConversationResponse, IMessageResponse} from "../types/chat.type.ts";
import {useSelector} from "react-redux";
import {getUserId} from "../store/reducers/auth.ts";

export const useChat = () => {
    const instance = useAxiosInstance();
    const thisUserId = useSelector(getUserId)
    const [conversations, setConversations] = useState<IConversation[]>([]);
    const [messages, setMessages] = useState<IMessageResponse[]>([]);
    const [loading, setLoading] = useState(false);

    const sendMessage = useCallback(async (userId: string, message: string) => {
        try {
            const payload = {message, userId};
            await instance.post("/api/Chatmessage", payload);
            setMessages(prev => [...prev, {
                id: 0,
                senderId: thisUserId,
                message: message,
                sentAt: new Date().toISOString(),
            }]);
        } catch (error) {
            getErrorMessage(error as AxiosError);
        }
    }, [instance, thisUserId]);

    const getConversations = useCallback(async () => {
        setLoading(true);
        try {
            const res: AxiosResponse<IConversationResponse> = await instance.get("/api/Chatmessage");
            setConversations(res.data.data);
        } catch (error) {
            getErrorMessage(error as AxiosError);
        } finally {
            setLoading(false);
        }
    }, [instance]);

    const getChatMessage = useCallback(async (userId: string) => {
        try {
            const res: AxiosResponse<{ data: IMessageResponse[] }> = await instance.get(`/messageTo/${userId}`);
            setMessages(res.data.data);
            return res.data.data;
        } catch (error) {
            getErrorMessage(error as AxiosError);
        }
    }, [instance]);

    return {
        conversations,
        messages,
        setMessages,
        loading,
        getConversations,
        sendMessage,
        getChatMessage,
    };
};
