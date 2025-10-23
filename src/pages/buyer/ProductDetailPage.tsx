import React, {useEffect, useMemo} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {useProducts} from "../../hooks/useProduct.ts";
import {Breadcrumb, Result, Spin} from 'antd';
import ProductImageGallery from "../../components/buyer/product/ProductImageGallery.tsx";
import ProductInfo from "../../components/buyer/product/ProductInfo.tsx";
import RelatedItems from "../../components/buyer/product/RelatedItems.tsx";
import {useReview} from "../../hooks/useReview.ts";
import ProductReviews from "../../components/buyer/product/ProductReviews.tsx";
import {useSeller} from "../../hooks/useSeller.ts";
import {FaMapMarkerAlt, FaStore} from 'react-icons/fa';

const ProductDetailPage: React.FC = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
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
        window.scrollTo({top: 0, behavior: "instant"});
    }, []);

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
                subTitle="Sorry, the product you visited does not exist."
            />
        );
    }

    return (
        <main className="container mx-auto px-4 lg:px-20 py-8 md:py-15">
            <Breadcrumb
                className="!mb-4"
                items={[
                    {title: 'Sản phẩm'},
                    {title: product.name},
                ]}
            />

            <div className="flex flex-col lg:flex-row gap-8 md:gap-16">
                <ProductImageGallery images={product.images}/>
                <ProductInfo product={product} averageRating={averageRating} totalReviews={reviews.length}/>
            </div>
            {seller && (
                <div
                    className="mt-12 bg-gradient-to-br from-blue-50 to-white rounded-xl border-2 border-blue-100 shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-6 flex items-center gap-3">
                        <FaStore className="text-yellow-400 text-2xl"/>
                        <h3 className="text-2xl font-bold text-white">Thông tin người bán</h3>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-5">
                        {/* Shop Name */}
                        <div className="flex items-start gap-4 pb-4 border-b border-blue-100">
                            <div className="bg-yellow-400 rounded-lg p-3 flex-shrink-0">
                                <FaStore className="text-blue-900 text-lg"/>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Tên Shop</p>
                                <p className="text-lg font-bold text-blue-900 mt-1">{seller?.data?.shopName}</p>
                            </div>
                        </div>


                        {seller?.data?.businessAddress && (
                            <div className="flex items-start gap-4">
                                <div className="bg-yellow-400 rounded-lg p-3 flex-shrink-0">
                                    <FaMapMarkerAlt className="text-blue-900 text-lg"/>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Địa
                                        chỉ</p>
                                    <p className="text-base font-medium text-blue-900 mt-1">{seller?.data?.businessAddress.addressLine}</p>
                                    <p className="text-sm text-blue-700 mt-2">
                                        {seller?.data?.businessAddress.wardName}, {seller?.data?.businessAddress.districtName}, {seller?.data?.businessAddress.provinceName}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer CTA */}
                    <div className="bg-blue-50 px-6 py-4 border-t border-blue-100 flex gap-3">
                        <button onClick={() => {
                            if (product?.sellerId) {
                                navigate('/chat', {state: {partnerId: String(seller?.data?.userId)}});
                            }
                        }}
                                className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                            Liên hệ Shop
                        </button>
                        {/*<button*/}
                        {/*    className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">*/}
                        {/*    Xem Shop*/}
                        {/*</button>*/}
                    </div>
                </div>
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