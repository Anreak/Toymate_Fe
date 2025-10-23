export interface ICreateRefundRequest {
    orderId: number;
    reason: string;
    status: string
}