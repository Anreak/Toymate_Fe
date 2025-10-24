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
                    placeholder="Tìm kiếm theo tên sản phẩm..."
                    onSearch={onSearch}
                    onChange={(e) => onSearch(e.target.value)}
                    enterButton="Tìm"
                    allowClear
                />
            </div>
            <div className="flex items-center gap-2">
                <span>Sắp xếp theo:</span>
                <Select defaultValue="default" style={{width: 200}} onChange={onSortChange}>
                    <Option value="default">Mặc định</Option>
                    <Option value="price-asc">Giá: Thấp → Cao</Option>
                    <Option value="price-desc">Giá: Cao → Thấp</Option>
                    <Option value="name-asc">Tên: A → Z</Option>
                    <Option value="name-desc">Tên: Z → A</Option>
                </Select>
            </div>
        </div>
    );
};

export default ProductToolbar;
