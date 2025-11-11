export interface ICreateRefundRequest {
    orderId: number;
    userId: string
    reason: string;
    amount: number
}

export interface IRefundResponse {
    id: number,
    orderId: number,
    userId: string,
    amount: number,
    reason: string,
    status: string,
    requestDate: string,
    completionDate: string,
    refundTransactionId: string
}

export interface IUpdateRefundRequest {
    id: number,
    orderId: number,
    userId: string,
    amount: number,
    reason: string,
    status: string,
    completionDate: string,
    refundTransactionId: string
}