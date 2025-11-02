import {Spin} from "antd";
import {useCategory} from "../../../hooks/useCategory.ts";
import {useNavigate} from "react-router-dom";
import {useEffect, useMemo} from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Grid, Pagination} from "swiper/modules";
import logo from "../../../assets/images/logo.png";

type Cat = {
    id: string | number;
    name: string;
    imageUrl?: string;
};

export default function CategoryBrowseSection() {
    const navigate = useNavigate();
    const {listCategories, getListCategories} = useCategory();

    useEffect(() => {
        getListCategories();
    }, [getListCategories]);

    const cats = useMemo(() => {
        if (!listCategories) return [];
        return listCategories.map((c: Cat) => ({
            ...c,
        }));
    }, [listCategories]);

    return (
        <section className="bg-gray-50 py-12">
            <div className="container mx-auto max-w-screen-xl px-4">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
                    Danh Mục Sản Phẩm
                </h2>

                {!listCategories ? (
                    <div className="flex justify-center"><Spin/></div>
                ) : (
                    <Swiper
                        modules={[Grid, Pagination, Autoplay]}
                        // 2 hàng
                        grid={{rows: 2, fill: "row"}}
                        // số cột tuỳ breakpoint
                        slidesPerView={2}
                        spaceBetween={16}
                        breakpoints={{
                            640: {slidesPerView: 3, spaceBetween: 16},
                            768: {slidesPerView: 4, spaceBetween: 20},
                            1024: {slidesPerView: 5, spaceBetween: 24},
                            // 1280: {slidesPerView: 6, spaceBetween: 24},
                        }}
                        pagination={{clickable: true}}
                        autoplay={{delay: 3500, disableOnInteraction: false}}
                        className="!pb-10"
                    >
                        {cats.map((c: any) => (
                            <SwiperSlide key={c.id}>
                                <CategoryCard
                                    name={c.name}
                                    imageUrl={c.imageUrl}
                                    onClick={() => navigate(`/products?category=${c.id}`)}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </section>
    );
}

function CategoryCard({
                          name,
                          imageUrl,
                          onClick,
                      }: {
    name: string;
    imageUrl?: string;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className="group bg-yellow-300/50 relative w-full rounded-md shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none"
        >
            {/* khung tỉ lệ giống hình mẫu */}
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden">
                <div className="absolute inset-0 flex items-center p-4 md:p-6">
                    {imageUrl ? (
                        <img
                            loading="lazy"
                            src={imageUrl}
                            alt={name}
                            className="max-h-full max-w-full w-full h-full object-cover drop-shadow-sm transition-transform duration-300 rounded-md"
                        />
                    ) : (
                        <img
                            loading="lazy"
                            src={logo}
                            alt={name}
                            className="max-h-full max-w-full object-cover drop-shadow-sm transition-transform duration-300 rounded-md"
                        />
                    )}
                </div>

                {/* nhãn nhỏ góc trái dưới */}
                <div
                    className="absolute text-left left-3 bottom-0.5 text-[9px] md:text-[11px] uppercase text-blue font-bold z-10">
                    {name}
                </div>

            </div>
        </button>
    );
}
