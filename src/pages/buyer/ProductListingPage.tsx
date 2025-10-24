import React, {useEffect, useMemo, useState} from 'react';
import {useCategory} from "../../hooks/useCategory.ts";
import {useProducts} from "../../hooks/useProduct.ts";
import CategorySidebar from "../../components/buyer/product/CategorySidebar.tsx";
import ProductGrid from "../../components/buyer/product/ProductGrid.tsx";
import ProductToolbar from "../../components/buyer/product/ProductToolbar.tsx";
import {Pagination} from 'antd';
import {useLocation, useSearchParams} from 'react-router-dom';

const PAGE_SIZE = 9;

const ProductListingPage: React.FC = () => {
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | undefined>(undefined);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('default');
    const [currentPage, setCurrentPage] = useState(1);

    const location = useLocation();
    const [searchParams] = useSearchParams();

    const {listCategories, getListCategories} = useCategory();
    const {products: apiProducts, loading, getListProducts} = useProducts();

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "instant"});
    }, []);

    useEffect(() => {
        const state = location.state as { categoryId?: number } | null;
        if (state?.categoryId) {
            setSelectedCategoryId(Number(state.categoryId));
            return;
        }
        const q = searchParams.get('category');
        if (q) {
            const cid = Number(q);
            if (!Number.isNaN(cid)) setSelectedCategoryId(cid);
        }
    }, [location.key]);

    useEffect(() => {
        getListCategories().then();
    }, [getListCategories]);

    useEffect(() => {
        getListProducts({categoryId: selectedCategoryId})
            .then(() => setCurrentPage(1));
    }, [selectedCategoryId, getListProducts]);

    const processedProducts = useMemo(() => {
        let filtered = [...apiProducts];

        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        switch (sortOption) {
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filtered.sort((a, b) => b.name.localeCompare(a.name));
                break;
            default:
                break;
        }

        return filtered;
    }, [apiProducts, searchTerm, sortOption]);

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        return processedProducts.slice(startIndex, startIndex + PAGE_SIZE);
    }, [processedProducts, currentPage]);

    const handleCategorySelect = (id: number | null) => {
        setSelectedCategoryId(id === null ? undefined : id);
    };

    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const handleSortChange = (value: string) => {
        setSortOption(value);
        setCurrentPage(1);
    };

    // 6. RENDER
    return (
        <main className="container mx-auto px-4 py-8 lg:px-10 lg:py-20 min-h-screen">
            <div className="flex flex-col md:flex-row gap-8">
                <CategorySidebar
                    categories={listCategories}
                    loading={false}
                    activeCategoryId={selectedCategoryId || null}
                    onSelectCategory={handleCategorySelect}
                />

                <div className="w-full md:w-3/4">
                    <ProductToolbar onSearch={handleSearch} onSortChange={handleSortChange}/>

                    <ProductGrid
                        products={paginatedProducts}
                        loading={loading}
                        error={null}
                    />

                    {!loading && processedProducts.length > PAGE_SIZE && (
                        <div className="flex justify-center mt-8">
                            <Pagination
                                current={currentPage}
                                pageSize={PAGE_SIZE}
                                total={processedProducts.length}
                                onChange={(page) => setCurrentPage(page)}
                                showSizeChanger={false}
                            />
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
};

export default ProductListingPage;