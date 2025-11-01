import React, {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {useSeller} from "../../hooks/useSeller.ts";
import {Breadcrumb, Result, Spin} from 'antd';
import SellerInfo from "../../components/buyer/product/SellerInfo.tsx";
import ShopProductList from "../../components/buyer/shop/ShopProductList.tsx";
import {useProducts} from '../../hooks/useProduct.ts';

const ShopPage: React.FC = () => {
    const location = useLocation();
    const sellerId = location.pathname.split("/")[2];
    const {seller, loading: sellerLoading, getSellerById} = useSeller();

    // Dùng useProducts để lấy tổng số sản phẩm
    const {products, getListProducts} = useProducts();

    useEffect(() => {
        if (sellerId) {
            getSellerById(Number(sellerId));
            getListProducts({sellerId: Number(sellerId)}); // Gọi cả getListProducts
        }
    }, [sellerId, getSellerById, getListProducts]);

    if (sellerLoading) {
        return <div className="flex justify-center items-center h-screen"><Spin size="large"/></div>;
    }

    if (!seller || !seller.data) {
        return <Result status="404" title="404" subTitle="Xin lỗi, không tìm thấy gian hàng này."/>;
    }

    return (
        <main className="container mx-auto px-4 lg:px-30 py-8">
            <Breadcrumb
                className="!mb-6"
                items={[
                    {title: 'Trang chủ', href: '/'},
                    {title: seller.data.shopName},
                ]}
            />

            {/* Truyền thêm totalProducts vào SellerInfo */}
            <SellerInfo
                shopName={seller.data.shopName}
                userId={seller.data.userId}
                shopId={seller.data.id}
                totalProducts={products.length} // Lấy từ useProducts hook
            />

            {/* Component này giờ đã có sẵn các tính năng mới */}
            <ShopProductList sellerId={Number(sellerId)}/>
        </main>
    );
};

export default ShopPage;