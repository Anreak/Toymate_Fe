import React, {useEffect, useRef, useState} from 'react';
import {Avatar, Button, Empty, Form, Input} from 'antd';
import type {IConversation, IMessageResponse} from "../../../types/chat.type.ts";
import {useSelector} from 'react-redux';
import {getUserId} from "../../../store/reducers/auth.ts";
import clsx from 'clsx';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import {IoMdArrowBack} from "react-icons/io";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.tz.setDefault('Asia/Ho_Chi_Minh');

interface ChatWindowProps {
    messages: IMessageResponse[];
    onSendMessage: (text: string) => void;
    partnerId: string | null;
    activePartnerId: string | null;
    onBackToList: () => void;
    conversations: IConversation[];
    fallbackPartnerName?: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
                                                   messages,
                                                   onSendMessage,
                                                   partnerId,
                                                   activePartnerId,
                                                   onBackToList,
                                                   conversations,
                                                   fallbackPartnerName,
                                               }) => {
    const [form] = Form.useForm();
    const thisUserId = useSelector(getUserId);
    const [isMobile, setIsMobile] = useState<boolean>(false);

    const sameId = (a?: string | number | null, b?: string | number | null) =>
        a != null && b != null && String(a) === String(b);

    const conversation = conversations.find(
        (conv) => sameId(conv.user1Id, partnerId) || sameId(conv.user2Id, partnerId)
    );

    const partnerName =
        conversation
            ? (sameId(conversation.user1Id, partnerId) ? conversation.user1Name : conversation.user2Name)
            : (fallbackPartnerName ?? null);

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const lastMessage = messages.length > 0 ? messages[messages.length - 1] : null;
        const isMyLastMessage = lastMessage?.senderId === thisUserId;

        const threshold = 100;
        const isScrolledToBottom = container.scrollHeight - container.clientHeight <= container.scrollTop + threshold;

        if (isMyLastMessage || isScrolledToBottom) {
            bottomRef.current?.scrollIntoView({behavior: 'smooth'});
        }

    }, [messages, thisUserId]);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleFinish = (values: { message: string }) => {
        if (values.message.trim()) {
            onSendMessage(values.message.trim());
            form.resetFields();
        }
    };

    return (
        <div className="flex flex-col h-full bg-white min-h-0 overflow-hidden">
            <div className="p-4 border-b border-gray-200 font-semibold flex items-center gap-5">
                {isMobile && activePartnerId && (
                    <button
                        onClick={onBackToList}
                    >
                        <IoMdArrowBack/>
                    </button>
                )}<span className={'line-clamp-1'}>{partnerName || `User ${partnerId}`}</span>
            </div>
            <div ref={scrollContainerRef} className="flex-1 p-6 overflow-y-auto overscroll-contain bg-gray-50">
                {messages.length === 0 && <Empty description="Bắt đầu cuộc trò chuyện của bạn."/>}

                <div className="space-y-4">
                    {messages.map((msg) => {
                        const isMe = msg.senderId === thisUserId;
                        return (
                            <div key={msg.id} className={clsx('flex items-end gap-3', isMe && 'flex-row-reverse')}>
                                <Avatar>{isMe ? 'Bạn' : 'Họ'}</Avatar>
                                <div
                                    className={clsx('max-w-[70%] p-3 rounded-xl', isMe ? 'bg-blue-500 text-white' : 'bg-gray-200')}>
                                    <p>{msg.message}</p>
                                    <p className={clsx('text-xs mt-1 text-right', isMe ? 'text-blue-100' : 'text-gray-500')}>
                                        {dayjs.utc(msg.sentAt).tz().format('HH:mm')}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div ref={bottomRef}/>
            </div>

            <div className="p-4 border-t border-gray-200">
                <Form form={form} onFinish={handleFinish} className="flex gap-2">
                    <Form.Item name="message" className="flex-1 !mb-0" rules={[{required: true, message: ' '}]}>
                        <Input placeholder="Nhập tin nhắn..." size="large" autoComplete="off"/>
                    </Form.Item>
                    <Form.Item className="!mb-0">
                        <Button type="primary" htmlType="submit" size="large">Gửi</Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default ChatWindow;