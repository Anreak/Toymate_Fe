import React from 'react';
// import SectionHeader from '../common/SectionHeader';
import ProductCard from "../../common/ProductCard.tsx";
import {Empty, Spin} from 'antd';
import type {IProductSummary} from "../../../types/product.type.ts";

interface ProductSectionProps {
    products: IProductSummary[];
    loading: boolean;
}

const ProductSection: React.FC<ProductSectionProps> = ({products, loading}) => {
    return (
        <section className="container mx-auto mt-20">
            {/*<SectionHeader tag="Our Products" title="Explore Our Products"/>*/}

            <div className="min-h-[350px] mt-10">
                {loading && <div className="flex justify-center items-center h-full"><Spin size="large"/></div>}
                {!loading && (
                    products.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product}/>
                            ))}
                        </div>
                    ) : (
                        <Empty description="No products found."/>
                    )
                )}
            </div>

            <div className="text-center mt-12">
                <button className="bg-red-500 text-white px-12 py-4 rounded hover:bg-red-600">
                    View All Products
                </button>
            </div>
            <hr className="mt-16"/>
        </section>
    );
};

export default ProductSection;