import React from 'react';
import { Carousel } from 'antd';

const BannerCarousel: React.FC = () => {
  const banners = [
    {
      id: 1,
      imageUrl: 'https://toymate.in/cdn/shop/files/Desktop_Banners_1_209d9b43-605d-4afa-b9ee-bbad67440ae7.png?v=1761162177',
      alt: 'ToyMate Mania - Up to 40% Off',
      link: '/products'
    }
  ];

  return (
    <div className="w-full">
      <Carousel 
        autoplay 
        autoplaySpeed={4000} 
        dots={false}
        effect="fade"
      >
        {banners.map((banner) => (
          <div key={banner.id}>
            <a href={banner.link} className="block">
              <div className="relative overflow-hidden">
                <img 
                  src={banner.imageUrl} 
                  alt={banner.alt}
                  className="w-full h-auto object-cover"
                  style={{ display: 'block' }}
                />
              </div>
            </a>
          </div>
        ))}
      </Carousel>

      <style>{`
        .slick-slider {
          margin: 0 !important;
        }
        .slick-list, .slick-track {
          margin: 0 !important;
          padding: 0 !important;
        }
        .slick-slide {
          margin: 0 !important;
          padding: 0 !important;
        }
        .slick-slide > div {
          margin: 0 !important;
          padding: 0 !important;
        }
      `}</style>
    </div>
  );
};

export default BannerCarousel;

