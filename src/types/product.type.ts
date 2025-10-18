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
}