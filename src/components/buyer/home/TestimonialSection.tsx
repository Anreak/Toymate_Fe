import React from 'react';
import { Carousel } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  comment: string;
}

const TestimonialSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Nguyễn Thị Hương',
      location: 'Hà Nội',
      comment: 'Bộ mô hình lắp ráp sưu tầm cực kỳ tinh xảo, chi tiết sắc nét. Trải nghiệm lắp ráp thú vị và trưng bày rất nổi bật.'
    },
    {
      id: 2,
      name: 'Trần Văn Minh',
      location: 'Hồ Chí Minh',
      comment: 'Khớp nối khít, chi tiết đúc sắc sảo, lắp ráp mượt. Rất phù hợp cho người chơi có đam mê và  nhà sưu tầm nghiêm túc.'
    },
    {
      id: 3,
      name: 'Phạm Thị Lan',
      location: 'Đà Nẵng',
      comment: 'Phiên bản giới hạn đáng giá. Hướng dẫn rõ ràng, ngàm fit tốt, phụ kiện đầy đủ — lắp xong trưng bày cực kỳ đẹp.'
    },
    {
      id: 4,
      name: 'Lê Hoàng Nam',
      location: 'Cần Thơ',
      comment: 'Thiết kế tỉ mỉ, tỷ lệ chuẩn, cảm giác “premium”. Sau lắp, khối đứng vững và pose rất đẹp trong tủ trưng bày.'
    },
    {
      id: 5,
      name: 'Hoàng Thị Mai',
      location: 'Hải Phòng',
      comment: 'Danh mục kit lắp ráp phong phú, nhiều dòng độc quyền/hiếm. Rất lý tưởng cho người sưu tầm muốn nâng tầm bộ sưu tập.'
    }
  ];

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

  return (
    <section className="py-20 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-800 uppercase tracking-wide" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Phản Hồi Của Khách Hàng
        </h2>

        {/* Carousel */}
        <div className="relative px-16">
          <PrevArrow />
          <NextArrow />
          
          <Carousel
            ref={carouselRef}
            dots={false}
            slidesToShow={3}
            slidesToScroll={1}
            autoplay
            autoplaySpeed={5000}
            speed={800}
            infinite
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
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="px-3 py-4">
                <div className="bg-gray-50 rounded-3xl border border-gray-100 hover:border-gray-200 hover:bg-white shadow-sm hover:shadow-xl transition-all duration-500 p-10 h-full transform hover:-translate-y-2">
                  {/* Quote Icon */}
                  <div className="flex justify-center mb-6">
                    <svg
                      className="w-14 h-14 text-red-500 opacity-80"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6.5 10c-1 0-2.2.6-2.2 1.9 0 .9.5 1.6 1.2 2l-.9 2.6c-.1.2 0 .4.2.5h.2c.1 0 .2-.1.3-.2l1.7-2.5c1.5-.3 2.5-1.5 2.5-3.1C9.5 9.6 8.4 10 6.5 10zm9 0c-1 0-2.2.6-2.2 1.9 0 .9.5 1.6 1.2 2l-.9 2.6c-.1.2 0 .4.2.5h.2c.1 0 .2-.1.3-.2l1.7-2.5c1.5-.3 2.5-1.5 2.5-3.1 0-1.6-1.1-1.2-3-1.2z"/>
                    </svg>
                  </div>

                  {/* Comment */}
                  <p className="text-gray-700 text-center mb-8 leading-relaxed italic text-base min-h-[120px] flex items-center justify-center">
                    "{testimonial.comment}"
                  </p>

                  {/* Author */}
                  <div className="text-center pt-6 border-t border-gray-200">
                    <p className="font-bold text-gray-900 text-lg mb-1">
                      — {testimonial.name}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      <style>{`
        .slick-slide {
          padding: 0 8px;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slick-list {
          margin: 0 -8px;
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

export default TestimonialSection;

