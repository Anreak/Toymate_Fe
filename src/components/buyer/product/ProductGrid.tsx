import React from 'react';
import type {IProductSummary} from "../../../types/product.type.ts";
import ProductCard from "../../common/ProductCard.tsx";
import {Alert, Empty, Spin} from 'antd';

interface ProductGridProps {
    products: IProductSummary[];
    loading: boolean;
    error?: string | null;
}

const ProductGrid: React.FC<ProductGridProps> = ({products, loading, error}) => {
    if (loading) {
        return (
            <div className="flex justify-center items-center w-full h-96">
                <Spin size="large"/>
            </div>
        );
    }

    if (error) {
        return <Alert message="Error" description={error} type="error" showIcon/>;
    }

    if (products.length === 0) {
        return <Empty description="No products found for this category."/>;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>
    );
};

export default ProductGrid;