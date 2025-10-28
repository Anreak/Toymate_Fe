import React, {useEffect} from 'react';
import {useProducts} from "../../hooks/useProduct.ts";
import ProductSection from "../../components/buyer/home/ProductSection.tsx";
import CategoryBrowseSection from "../../components/buyer/home/CategoryBrowseSection.tsx";
import BannerCarousel from "../../components/buyer/home/BannerCarousel.tsx";
import TestimonialSection from "../../components/buyer/home/TestimonialSection.tsx";
import ProductSlider from "../../components/buyer/home/ProductSlider.tsx";
// import Services from '../components/home/Services';

const HomePage: React.FC = () => {
    const {products, loading: productsLoading, getListProducts} = useProducts();

    // Gọi API khi component mount
    useEffect(() => {
        getListProducts({}).then();
    }, []);

    return (
        <>
            <BannerCarousel />
            

            
            <main className="max-w-screen-xl mx-auto px-4">
                <ProductSection
                    products={products.slice(0, 3)}
                    loading={productsLoading}
                />
                <TestimonialSection />
                
            <ProductSlider 
                products={products}
                loading={productsLoading}
                title="SẢN PHẨM NỔI BẬT"
                subtitle=""
            />
                <CategoryBrowseSection
                    loading={false}
                />

            </main>
        </>
    );
};

export default HomePage;