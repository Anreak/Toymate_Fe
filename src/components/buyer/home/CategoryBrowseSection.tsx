import React, {useEffect} from 'react';
import SectionHeader from "../../common/SectionHeader.tsx";
import {Spin} from 'antd';
import {useCategory} from "../../../hooks/useCategory.ts";
import {useNavigate} from 'react-router-dom';

interface CategoryBrowseSectionProps {
    loading: boolean;
}

const CategoryBrowseSection: React.FC<CategoryBrowseSectionProps> = ({loading}) => {
    const navigate = useNavigate();
    const {listCategories, getListCategories} = useCategory()

    useEffect(() => {
        getListCategories().then()
    }, [getListCategories])
    return (
        <section className="container mx-auto mt-20 lg:px-20">
            <SectionHeader tag="Danh mục" title="Tìm kiếm theo danh mục"/>

            {loading ? (
                <div className="flex justify-center mt-10"><Spin/></div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 mt-10">
                    {listCategories.map((category) => (
                        <div
                            key={category.id}
                            onClick={() => {
                                navigate(`/products?category=${category.id}`);
                            }}
                            className="border text-blue bg-yellow border-gray-300 rounded p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-yellow hover:!text-blue transition-all duration-300 hover:scale-[103%]"
                        >
                            <span className={'font-bold'}>{category.name}</span>
                        </div>
                    ))}
                </div>
            )}
            <hr className="mt-16 bg-gray-300"/>
        </section>
    );
};

export default CategoryBrowseSection;