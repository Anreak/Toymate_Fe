export interface IReviewResponse {
    id: number;
    productId: number;
    userId: string;
    userName?: string;
    avatarUrl?: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface ICreateReviewRequest {
    productId: number;
    userId: string;
    rating: number;
    comment: string;
}

export interface IUpdateReviewRequest {
    id: number;
    productId: number;
    userId: string;
    rating: number;
    comment: string;
}