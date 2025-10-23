import type React from "react"
import {FaArrowRight, FaBox} from "react-icons/fa"
import type {IProductSummary} from "../../../types/product.type"
import ProductCard from "../../common/ProductCard"

interface RelatedItemsProps {
    products: IProductSummary[]
}

const RelatedItems: React.FC<RelatedItemsProps> = ({products}) => {
    if (products.length === 0) return null

    return (
        <section className="mt-20 mb-12">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-13 h-13 bg-yellow rounded-lg">
                        <FaBox className="text-white text-lg"/>
                    </div>
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Sản phẩm liên quan</h2>
                        <p className="text-sm text-gray-500 mt-1">Khám phá những sản phẩm tương tự mà bạn có thể quan
                            tâm</p>
                    </div>
                </div>
                <button
                    className="hidden md:flex items-center gap-2 px-4 py-2 text-blue hover:bg-red-50 rounded-lg transition-colors duration-200">
                    <span className="font-medium">Xem tất cả</span>
                    <FaArrowRight className="text-sm"/>
                </button>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {products.slice(0, 4).map((product) => (
                    <div key={product.id}
                         className="transform transition-all duration-300">
                        <ProductCard product={product}/>
                    </div>
                ))}
            </div>

            {/* View All Button for Mobile */}
            <div className="md:hidden mt-8 flex justify-center">
                <button
                    className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200 font-medium">
                    <span>Xem tất cả sản phẩm liên quan</span>
                    <FaArrowRight className="text-sm"/>
                </button>
            </div>
        </section>
    )
}

export default RelatedItems
