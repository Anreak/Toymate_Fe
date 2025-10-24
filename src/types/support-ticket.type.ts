// export interface ICreateSupportTicketRequest {
//     subject: string;
//     description: string;
// }

export interface ISupportTicketResponse {
    id: number,
    userId: string,
    userName: string,
    subject: string,
    description: string,
    status: string,
    createdAt: string,
    closedAt: string
}

export interface ISupportTicketDetailsResponse {
    result: number,
    message: string,
    data: ISupportTicketResponse
}