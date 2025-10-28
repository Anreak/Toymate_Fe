import React from 'react';
import { Carousel, Empty, Spin } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import ProductCard from '../product/ProductCard.tsx';
import type { IProductSummary } from '../../../types/product.type.ts';

interface ProductSliderProps {
  products: IProductSummary[];
  loading?: boolean;
  title?: string;
  subtitle?: string;
}

const ProductSlider: React.FC<ProductSliderProps> = ({ 
  products, 
  loading = false,
  title = 'Sản phẩm nổi bật',
  subtitle = 'Khám phá các sản phẩm tốt nhất của chúng tôi'
}) => {
  const carouselRef = React.useRef<any>(null);

  const NextArrow = () => (
    <button
      onClick={() => carouselRef.current?.next()}
      className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full shadow-lg hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 border-4 border-white"
    >
      <RightOutlined className="text-xl" />
    </button>
  );

  const PrevArrow = () => (
    <button
      onClick={() => carouselRef.current?.prev()}
      className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full shadow-lg hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 border-4 border-white"
    >
      <LeftOutlined className="text-xl" />
    </button>
  );

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex justify-center items-center h-96">
            <Spin size="large" />
          </div>
        </div>
      </section>
    );
  }

  if (!products || products.length === 0) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-4">
          <Empty description="Không có sản phẩm" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3 uppercase tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-600 text-lg">
              {subtitle}
            </p>
          )}
        </div>

        {/* Carousel */}
        <div className="relative px-16">
          {products.length > 3 && <PrevArrow />}
          {products.length > 3 && <NextArrow />}
          
          <Carousel
            ref={carouselRef}
            dots={false}
            slidesToShow={3}
            slidesToScroll={1}
            autoplay
            autoplaySpeed={4000}
            speed={800}
            infinite={products.length > 3}
            cssEase="cubic-bezier(0.4, 0, 0.2, 1)"
            responsive={[
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 2,
                  slidesToScroll: 1,
                }
              },
              {
                breakpoint: 640,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                }
              }
            ]}
          >
            {products.map((product) => (
              <div key={product.id} className="px-6 py-4">
                <div className="flex justify-center transform transition-all duration-300 hover:scale-105">
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      <style>{`
        .slick-slide {
          padding: 0 12px;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slick-list {
          margin: 0 -12px;
          padding: 20px 0 !important;
        }
        .slick-track {
          display: flex !important;
          align-items: stretch;
        }
        .slick-slide > div {
          height: 100%;
        }
        .slick-slide > div > div {
          height: 100%;
        }
      `}</style>
    </section>
  );
};

export default ProductSlider;

