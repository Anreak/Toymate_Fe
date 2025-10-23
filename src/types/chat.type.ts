export interface IConversation {
    id: number
    user1Id: string
    user2Id: string
    createdAt: string
    lastUpdated: string
}

export interface IConversationResponse {
    result: number
    message: string | null
    data: IConversation[]
}

export interface IMessageRequest {
    message: string
    userId: string
}

export interface IMessageResponse {
    id: number
    message: string
    sentAt: string
    senderId: string
}