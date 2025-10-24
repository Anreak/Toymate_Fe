export interface ICreateRefundRequest {
    orderId: number;
    reason: string;
    status: string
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