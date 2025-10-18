import React, {useEffect} from 'react';
import {useParams} from 'react-router-dom';
import {useProducts} from "../../hooks/useProduct.ts";
import {Breadcrumb, Result, Spin} from 'antd';
import ProductImageGallery from "../../components/buyer/product/ProductImageGallery.tsx";
import ProductInfo from "../../components/buyer/product/ProductInfo.tsx";
import RelatedItems from "../../components/buyer/product/RelatedItems.tsx";

const ProductDetailPage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const {
        product,
        products: relatedProducts,
        loading,
        getProductById,
        getListProducts
    } = useProducts();

    useEffect(() => {
        if (id) {
            getProductById(Number(id)).then();
        }
    }, [id, getProductById]);

    useEffect(() => {
        if (product) {
            getListProducts({categoryId: product.categoryId}).then();
        }
    }, [product, getListProducts]);

    const filteredRelatedProducts = relatedProducts.filter(p => p.id !== product?.id);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Spin size="large"/>
            </div>
        );
    }

    if (!product) {
        return (
            <Result
                status="404"
                title="404"
                subTitle="Sorry, the product you visited does not exist."
            />
        );
    }

    return (
        <main className="container mx-auto px-4 lg:px-20 py-8 md:py-15">
            <Breadcrumb
                className="!mb-4"
                items={[
                    {title: 'Account'},
                    {title: 'Gaming'},
                    {title: product.name},
                ]}
            />

            <div className="flex flex-col lg:flex-row gap-8 md:gap-16">
                <ProductImageGallery images={product.productimages as any[]}/>
                <ProductInfo product={product}/>
            </div>

            <RelatedItems products={filteredRelatedProducts}/>
        </main>
    );
};

export default ProductDetailPage;