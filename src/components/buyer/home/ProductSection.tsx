import React from 'react';
// import SectionHeader from '../common/SectionHeader';
import ProductCard from "../product/ProductCard.tsx";
import {Empty, Spin} from 'antd';
import type {IProductSummary} from "../../../types/product.type.ts";
import {Link} from "react-router-dom";

interface ProductSectionProps {
    products: IProductSummary[];
    loading: boolean;
}

const ProductSection: React.FC<ProductSectionProps> = ({products, loading}) => {
    return (
        <section className="container mx-auto mt-20 lg:px-20">
            {/*<SectionHeader tag="Our Products" title="Explore Our Products"/>*/}

            <div className="min-h-[350px] mt-10">
                {loading && <div className="flex justify-center items-center h-full"><Spin size="large"/></div>}
                {!loading && (
                    products.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <Link to={"/products"}
                      className="bg-yellow text-blue font-bold px-12 py-4 rounded transition-all duration-300 hover:!bg-yellow-500 hover:scale-[103%] hover:shadow-xl">
                    View All Products
                </Link>
            </div>
            <hr className="mt-16 text-gray-200"/>
        </section>
    );
};

export default ProductSection;