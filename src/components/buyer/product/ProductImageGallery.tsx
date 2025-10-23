import React, {useEffect, useState} from 'react';
import {Image} from "antd"
import clsx from 'clsx';

interface Image {
    id: number;
    imageUrl: string;
}

interface ProductImageGalleryProps {
    images: Image[];
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({images = []}) => {
    const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);

    useEffect(() => {
        if (images.length > 0) {
            setSelectedImage(images[0].imageUrl);
        }
    }, [images]);

    if (images.length === 0) {
        return <div className="w-full lg:w-1/2 bg-gray-100 flex items-center justify-center aspect-square rounded"><p>No
            Image Available</p></div>;
    }

    return (
        <div className="w-full lg:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-x-visible">
                {images.map((image) => (
                    <div
                        key={image.id}
                        onClick={() => setSelectedImage(image.imageUrl)}
                        className={clsx(
                            'bg-gray-100 rounded cursor-pointer flex-shrink-0 w-24 h-24 flex items-center justify-center overflow-hidden',
                            'hover:border-yellow-500 border-2',
                            selectedImage === image.imageUrl ? 'border-blue-500' : 'border-transparent'
                        )}
                    >
                        <img src={image.imageUrl} alt="product thumbnail"
                             className="object-cover"/>
                    </div>
                ))}
            </div>

            {/* Main Image */}
            <div className="bg-gray-100 rounded flex-1 flex items-center justify-center h-[300px] md:h-auto">
                <Image src={selectedImage} alt="main product" className="max-w-full max-h-full object-contain"/>
            </div>
        </div>
    );
};

export default ProductImageGallery;