import React, {useEffect, useMemo, useState} from 'react';
import {useProducts} from "../../../hooks/useProduct.ts";
import {Empty, Input, Pagination, Select, Spin} from 'antd';
import ProductGrid from "../product/ProductGrid.tsx";
import clsx from "clsx";

const {Search} = Input;
const {Option} = Select;

interface ShopProductListProps {
    sellerId: number;
}

const PAGE_SIZE = 9;

const ShopProductList: React.FC<ShopProductListProps> = ({sellerId}) => {
    const {products: allProducts, loading, getListProducts} = useProducts();

    // State cho việc filter/sort ở Frontend
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('default');
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

    useEffect(() => {
        if (sellerId) {
            getListProducts({sellerId: Number(sellerId)});
        }
    }, [sellerId, getListProducts]);

    const shopCategories = useMemo(() => {
        const categories = new Map<number, string>();
        allProducts.forEach(p => {
            if (p.categoryId && p.categoryName) {
                categories.set(p.categoryId, p.categoryName);
            }
        });
        return Array.from(categories.entries()).map(([id, name]) => ({id, name}));
    }, [allProducts]);

    // Xử lý logic search và sort ở Frontend
    const processedProducts = useMemo(() => {
        let filtered = [...allProducts];
        if (selectedCategoryId !== null) {
            filtered = filtered.filter(p => p.categoryId === selectedCategoryId);
        }
        if (searchTerm) {
            filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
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
            default:
                break;
        }
        return filtered;
    }, [allProducts, searchTerm, selectedCategoryId, sortOption]);

    const handleCategoryClick = (categoryId: number | null) => {
        setSelectedCategoryId(categoryId);
        setCurrentPage(1); // Reset về trang đầu tiên khi đổi bộ lọc
    };

    const paginatedProducts = processedProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    if (loading) {
        return <div className="text-center py-10"><Spin size="large"/></div>;
    }

    if (allProducts.length === 0) {
        return <Empty description="Shop này chưa có sản phẩm nào."/>;
    }

    return (
        <div className="mt-8">
            <div className="flex gap-8 relative">
                {shopCategories.length > 0 && (
                    <aside className="hidden lg:block w-1/5 sticky top-24">
                        <h3 className="font-semibold mb-3">Danh mục</h3>
                        <ul className="space-y-1">
                            {/* Nút "Tất cả sản phẩm" */}
                            <li>
                                <a
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleCategoryClick(null);
                                    }}
                                    href="#"
                                    className={clsx(
                                        "block px-3 py-2 rounded-md transition-colors",
                                        selectedCategoryId === null ? 'bg-yellow text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                                    )}
                                >
                                    Tất cả sản phẩm
                                </a>
                            </li>
                            {shopCategories.map(cat => (
                                <li key={cat.id}>
                                    <a
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleCategoryClick(cat.id);
                                        }}
                                        href="#"
                                        className={clsx(
                                            "block px-3 py-2 rounded-md transition-colors",
                                            selectedCategoryId === cat.id ? 'bg-yellow text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'
                                        )}
                                    >
                                        {cat.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </aside>
                )}

                {/* Cột phải: Lưới sản phẩm */}
                <div className="flex-1">
                    <div className="bg-gray-100 p-4 rounded-lg mb-6 flex flex-col md:flex-row items-center gap-4">
                        <Search
                            placeholder="Tìm trong shop..."
                            allowClear
                            onChange={e => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="flex-1"
                        />
                        <div className="flex items-center gap-2">
                            <span className="text-gray-600">Sắp xếp theo:</span>
                            <Select defaultValue="default" style={{width: 180}} onChange={value => {
                                setSortOption(value);
                                setCurrentPage(1);
                            }}>
                                <Option value="default">Mặc định</Option>
                                <Option value="price-asc">Giá: Thấp đến Cao</Option>
                                <Option value="price-desc">Giá: Cao đến Thấp</Option>
                                <Option value="name-asc">Tên: A-Z</Option>
                            </Select>
                        </div>
                    </div>
                    <ProductGrid
                        products={paginatedProducts}
                        loading={false} // Loading đã được xử lý ở trên
                    />

                    {processedProducts.length > PAGE_SIZE && (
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
        </div>
    );
};

export default ShopProductList;