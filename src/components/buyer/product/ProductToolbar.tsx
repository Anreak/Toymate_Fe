import React from 'react';
import {Input, Select} from 'antd';

const {Search} = Input;
const {Option} = Select;

interface ProductToolbarProps {
    onSearch: (value: string) => void;
    onSortChange: (value: string) => void;
}

const ProductToolbar: React.FC<ProductToolbarProps> = ({onSearch, onSortChange}) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
            <div className="w-full md:w-1/3">
                <Search
                    placeholder="Search product name..."
                    onSearch={onSearch}
                    onChange={(e) => onSearch(e.target.value)}
                    enterButton
                    allowClear
                />
            </div>
            <div className="flex items-center gap-2">
                <span>Sort By:</span>
                <Select defaultValue="default" style={{width: 180}} onChange={onSortChange}>
                    <Option value="default">Default</Option>
                    <Option value="price-asc">Price: Low to High</Option>
                    <Option value="price-desc">Price: High to Low</Option>
                    <Option value="name-asc">Name: A to Z</Option>
                    <Option value="name-desc">Name: Z to A</Option>
                </Select>
            </div>
        </div>
    );
};

export default ProductToolbar;