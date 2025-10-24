export interface IProductSummary {
    id: number;
    sellerId: number;
    sellerName: string;
    categoryId: number;
    categoryName: string;
    name: string;
    description: string;
    price: number;
    soldItem: number;
    quantity: number;
    imageUrl?: string;
    originalPrice?: number;
    images: IProductImage[]
}

export interface IProductImage {
    id: number,
    imageUrl: string,
    displayOrder: number
}

export interface IProductResponse {
    id: number;
    sellerId: number;
    categoryId: number;
    name: string;
    description: string;
    weight: number;
    price: number;
    soldItem: number;
    quantity: number;
    createdAt: string;
    isAvailable: boolean;
    cartitems: unknown[];
    category: unknown | null;
    orderitems: unknown[];
    images: IProductImage[];
    reviews: unknown[];
    seller: unknown | null;
    collections: unknown[];
    categoryName: string
}

export interface ISellerProductSummary {
    id: number;
    categoryId: number;
    categoryName: string;
    name: string;
    description: string;
    weight: number;
    price: number;
    soldItem: number;
    quantity: number;
    createdAt: string;
    isAvailable: boolean;
    images: IProductImage[];
}

export interface ISellerProductResponse {
    result: number;
    message: string;
    data: ISellerProductSummary[];
}

export interface IProductDetailSummary {
    id: number;
    sellerId: number;
    sellerName: string;
    categoryId: number;
    categoryName: string;
    name: string;
    description: string;
    price: number;
    soldItem: number;
    quantity: number;
    weight: number;
    isAvailable: boolean;
    isBanned: boolean;
    images: IProductImage[];
}

export interface IProductDetailSummaryResponse {
    result: number;
    message: string;
    data: IProductDetailSummary | null;
}

export interface ICreateProductRequest {
    categoryId: number,
    name: string,
    description: string,
    price: number,
    weight: number,
    isAvailable: boolean
}

