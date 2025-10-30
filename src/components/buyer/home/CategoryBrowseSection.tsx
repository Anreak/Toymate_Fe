import {Spin} from 'antd';
import {useCategory} from "../../../hooks/useCategory.ts";
import {useNavigate} from 'react-router-dom';
import {useEffect} from "react";

const CategoryBrowseSection: React.FC = () => {
    const navigate = useNavigate();
    const {listCategories, getListCategories} = useCategory();

    useEffect(() => {
        getListCategories();
    }, [getListCategories]);

    return (
        <section className="bg-gray-50 py-12">
            <div className="container mx-auto max-w-screen-xl px-4">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
                    Danh Mục Sản Phẩm
                </h2>

                {!listCategories ? (
                    <div className="flex justify-center"><Spin/></div>
                ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                        {listCategories.map((category) => (
                            <div
                                key={category.id}
                                onClick={() => navigate(`/products?category=${category.id}`)}
                                className="group flex items-center justify-center text-center p-4 h-24 bg-white border border-gray-200 rounded-lg cursor-pointer transition-all duration-300 hover:border-yellow-500 hover:shadow-lg hover:-translate-y-1"
                            >
                                <span
                                    className='text-base font-bold text-gray-800 group-hover:text-yellow-500 transition-colors'>
                                    {category.name}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CategoryBrowseSection;