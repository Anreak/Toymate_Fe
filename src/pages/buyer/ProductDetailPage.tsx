import React, {useEffect, useMemo} from 'react';
import {useParams} from 'react-router-dom';
import {useProducts} from "../../hooks/useProduct.ts";
import {Breadcrumb, Result, Spin} from 'antd';
import ProductImageGallery from "../../components/buyer/product/ProductImageGallery.tsx";
import ProductInfo from "../../components/buyer/product/ProductInfo.tsx";
import RelatedItems from "../../components/buyer/product/RelatedItems.tsx";
import {useReview} from "../../hooks/useReview.ts";
import ProductReviews from "../../components/buyer/product/ProductReviews.tsx";
import {useSeller} from "../../hooks/useSeller.ts";
import SellerInfo from "../../components/buyer/product/SellerInfo.tsx";

const ProductDetailPage: React.FC = () => {
    const {id} = useParams<{ id: string }>();

    const {
        product,
        products: relatedProducts,
        loading,
        getProductById,
        getListProducts
    } = useProducts();

    const {reviews, isLoading: reviewLoading, getReviewsByProductId} = useReview();
    const {seller, getSellerById} = useSeller();

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "smooth"});
    }, [id]);

    const averageRating = useMemo(() => {
        if (reviews.length === 0) return 0;
        const total = reviews.reduce((sum, r) => sum + r.rating, 0);
        return total / reviews.length;
    }, [reviews]);

    useEffect(() => {
        if (id) {
            const productId = Number(id);
            getProductById(productId).then();
            getReviewsByProductId(productId).then();
        }
    }, [id, getProductById, getReviewsByProductId]);

    useEffect(() => {
        if (product) {
            getListProducts({categoryId: product.categoryId}).then();
        }
    }, [product, getListProducts]);

    useEffect(() => {
        if (product?.sellerId) {
            getSellerById(product.sellerId).then();
        }
    }, [product, getSellerById]);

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
                subTitle="Xin lỗi, sản phẩm bạn truy cập không tồn tại."
            />
        );
    }

    return (
        <main className="container mx-auto px-4 lg:px-20 py-8 md:py-12">
            <Breadcrumb
                className="!mb-4"
                items={[
                    {title: 'Sản phẩm'},
                    {title: product.categoryName || 'Danh mục'},
                    {title: product.name},
                ]}
            />

            {/* Main content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                <ProductImageGallery images={product.images || []}/>
                <ProductInfo
                    product={product}
                    averageRating={averageRating}
                    totalReviews={reviews.length}
                />
            </div>

            {!seller ? (
                <div className="text-center mt-12"><Spin/></div>
            ) : seller?.data && (
                <SellerInfo seller={seller.data}/>
            )}

            <ProductReviews
                onReviewDone={() => getReviewsByProductId(Number(id)).then()}
                productId={product.id}
                reviews={reviews}
                isLoading={reviewLoading}
            />

            <RelatedItems products={filteredRelatedProducts}/>
        </main>
    );
};

export default ProductDetailPage;
