import React, {useEffect, useState} from 'react';
import {Image} from "antd";
import clsx from 'clsx';

interface Img {
    id: number;
    imageUrl: string;
    displayOrder?: number;
}

interface ProductImageGalleryProps {
    images: Img[];
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({images = []}) => {
    const sorted = [...images].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);

    useEffect(() => {
        if (sorted.length > 0) setSelectedImage(sorted[0].imageUrl);
    }, [images]); // intentionally depend on original array

    if (sorted.length === 0) {
        return (
            <div className="w-full lg:w-full bg-gray-100 flex items-center justify-center aspect-square rounded">
                <p className="text-gray-500">Không có hình ảnh</p>
            </div>
        );
    }

    return (
        <div className="w-full flex flex-col md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible max-md:pb-1">
                {sorted.map((image) => {
                    const active = selectedImage === image.imageUrl;
                    return (
                        <button
                            key={image.id}
                            onClick={() => setSelectedImage(image.imageUrl)}
                            className={clsx(
                                'rounded-lg flex-shrink-0 w-20 h-20 overflow-hidden border transition',
                                active ? 'border-[#4f3f8b] ring-2 ring-[#3ea6c1]/40' : 'border-gray-200 hover:border-gray-300'
                            )}
                            aria-label="Xem ảnh"
                        >
                            {/* dùng <img> nhỏ cho thumb để nhanh */}
                            <img
                                src={image.imageUrl}
                                alt="product thumbnail"
                                className="object-cover w-full h-full"
                                loading="lazy"
                            />
                        </button>
                    );
                })}
            </div>

            {/* Main Image (aspect-square, preview on click) */}
            <div className="bg-gray-50 rounded-xl flex-1 flex items-center justify-center">
                <div className="w-full aspect-square">
                    <Image
                        src={selectedImage}
                        alt="Ảnh sản phẩm"
                        className="!object-cover !w-full !h-full !rounded-xl"
                        preview={{mask: 'Nhấn để phóng to'}}
                        rootClassName="w-full h-full"
                    />
                </div>
            </div>
        </div>
    );
};

export default ProductImageGallery;
