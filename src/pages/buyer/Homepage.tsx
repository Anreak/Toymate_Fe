import React, {useEffect} from 'react';
import {useProducts} from "../../hooks/useProduct.ts";
import ProductSection from "../../components/buyer/home/ProductSection.tsx";
import CategoryBrowseSection from "../../components/buyer/home/CategoryBrowseSection.tsx";
// import Services from '../components/home/Services';

const HomePage: React.FC = () => {
    const {products, loading: productsLoading, getListProducts} = useProducts();

    // Gọi API khi component mount
    useEffect(() => {
        getListProducts({}).then();
    }, []);

    return (
        <main className="max-w-screen-xl mx-auto px-4">
            <ProductSection
                products={products.slice(0, 3)}
                loading={productsLoading}
            />

            <CategoryBrowseSection
                loading={false}
            />

            {/*<Services/>*/}
        </main>
    );
};

export default HomePage;