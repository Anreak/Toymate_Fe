import React from 'react';
import type {ICategoryResponse} from "../../../types/category.type.ts";
import clsx from 'clsx';
import {Spin} from 'antd';

interface CategorySidebarProps {
    categories: ICategoryResponse[];
    loading: boolean;
    activeCategoryId: number | null;
    onSelectCategory: (id: number | null) => void;
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({categories, loading, activeCategoryId, onSelectCategory}) => {
    return (
        <div className="md:w-1/4 pr-8 sticky top-25 self-start">
            <h2 className="text-xl font-bold mb-4">Categories</h2>
            {loading ? (
                <Spin/>
            ) : (
                <ul className="space-y-2">
                    <li
                        onClick={() => onSelectCategory(null)}
                        className={clsx(
                            'cursor-pointer px-4 py-2 rounded transition-colors',
                            activeCategoryId === null ? 'bg-yellow text-white' : 'hover:bg-gray-100'
                        )}
                    >
                        All Categories
                    </li>
                    {categories.map((category) => (
                        <li
                            key={category.id}
                            onClick={() => onSelectCategory(category.id)}
                            className={clsx(
                                'cursor-pointer px-4 py-2 rounded transition-colors',
                                activeCategoryId === category.id ? 'bg-yellow text-white' : 'hover:bg-gray-100'
                            )}
                        >
                            {category.name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CategorySidebar;