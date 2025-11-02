import React, {useCallback, useEffect, useState} from 'react';
import {useChat} from "../../hooks/useChat.ts";
import ConversationList from "../../components/common/chat/ConversationList.tsx";
import ChatWindow from "../../components/common/chat/ChatWindow.tsx";
import {useLocation} from 'react-router-dom';

const POLLING_INTERVAL = 10000;

const ChatPage: React.FC = () => {
    const location = useLocation();
    const [activePartnerId, setActivePartnerId] = useState<string | null>(null);
    const [fallbackPartnerName, setFallbackPartnerName] = useState<string | null>(null);

    const [isMobile, setIsMobile] = useState<boolean>(false);

    const {
        conversations, messages, setMessages, loading,
        getConversations, getChatMessage, sendMessage
    } = useChat();

    const fetchConversations = useCallback(async () => {
        await getConversations();
    }, [getConversations]);

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "instant"});
    }, []);

    useEffect(() => {
        const st = location.state as { partnerId?: string; partnerName?: string } | null;
        const initialPartner = st?.partnerId;
        if (initialPartner) {
            setActivePartnerId(String(initialPartner));
            setFallbackPartnerName(st?.partnerName ?? null);
            getChatMessage(String(initialPartner)).then();
        }
    }, [location.state]);

    useEffect(() => {
        fetchConversations().then();
    }, [fetchConversations]);

    const fetchMessages = useCallback(async (partnerId: string) => {
        await getChatMessage(partnerId);
    }, [getChatMessage]);

    useEffect(() => {
        if (!activePartnerId) return;
        setMessages([]);
        fetchMessages(activePartnerId);

        const intervalId = setInterval(() => {
            fetchMessages(activePartnerId);
            fetchConversations();
        }, POLLING_INTERVAL);

        return () => clearInterval(intervalId);
    }, [activePartnerId, fetchConversations, fetchMessages]);

    const handleSendMessage = async (messageText: string) => {
        if (activePartnerId) {
            await sendMessage(activePartnerId, messageText);
        }
    };

    // 👇 Responsive check
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleBackToList = () => {
        setActivePartnerId(null);
    };

    return (
        <main className="container mx-auto min-h-[calc(100vh-5rem)]">
            <div
                className="flex flex-col lg:flex-row border border-gray-200 rounded-lg h-[calc(100vh-5rem)] shadow-lg overflow-hidden sticky top-20 min-h-0">
                {(!isMobile || !activePartnerId) && (
                    <aside
                        className="w-full lg:w-1/3 border-r border-gray-200 bg-gray-50 h-full min-h-0 overflow-y-auto">
                        <ConversationList
                            conversations={conversations}
                            activePartnerId={activePartnerId}
                            onSelectPartner={(id) => {
                                setActivePartnerId(id);
                                setFallbackPartnerName(null);
                            }}
                            loading={loading}
                        />
                    </aside>
                )}

                {(activePartnerId || !isMobile) && (
                    <section className="w-full lg:w-2/3 relative h-full min-h-0">
                        {activePartnerId ? (
                            <ChatWindow
                                activePartnerId={activePartnerId}
                                partnerId={activePartnerId}
                                messages={messages}
                                onSendMessage={handleSendMessage}
                                onBackToList={handleBackToList}
                                conversations={conversations}
                                fallbackPartnerName={fallbackPartnerName ?? undefined}
                            />
                        ) : (
                            !isMobile && (
                                <div className="flex items-center justify-center h-full bg-gray-50">
                                    <p className="text-gray-500 text-lg">Chọn một cuộc trò chuyện để bắt đầu</p>
                                </div>
                            )
                        )}
                    </section>
                )}
            </div>
        </main>
    );
};

export default ChatPage;
