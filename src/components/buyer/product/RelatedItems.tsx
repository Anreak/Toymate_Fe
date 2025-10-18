import React from 'react';
import type {IProductSummary} from "../../../types/product.type.ts";
import SectionHeader from "../../common/SectionHeader.tsx";
import ProductCard from "../../common/ProductCard.tsx";

interface RelatedItemsProps {
    products: IProductSummary[];
}

const RelatedItems: React.FC<RelatedItemsProps> = ({products}) => {
    if (products.length === 0)
        return null
    return (
        <section className="mt-20">
            <SectionHeader tag="Related Item" title=""/>
            <div className="flex gap-8 overflow-x-auto pb-4 mt-8">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product}/>
                ))}
            </div>
        </section>
    );
};

export default RelatedItems;