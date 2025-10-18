import React, {useEffect, useState} from 'react';
import clsx from 'clsx';

interface Image {
    id: number;
    url: string;
}

interface ProductImageGalleryProps {
    images: Image[];
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({images = []}) => {
    const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);

    useEffect(() => {
        if (images.length > 0) {
            setSelectedImage(images[0].url);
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
                        onClick={() => setSelectedImage(image.url)}
                        className={clsx(
                            'bg-gray-100 rounded p-2 cursor-pointer flex-shrink-0 w-24 h-24 flex items-center justify-center',
                            'hover:border-red-500 border-2',
                            selectedImage === image.url ? 'border-red-500' : 'border-transparent'
                        )}
                    >
                        <img src={image.url} alt="product thumbnail" className="max-w-full max-h-full object-contain"/>
                    </div>
                ))}
            </div>

            {/* Main Image */}
            <div className="bg-gray-100 rounded flex-1 flex items-center justify-center p-4 h-[300px] md:h-auto">
                <img src={selectedImage} alt="main product" className="max-w-full max-h-full object-contain"/>
            </div>
        </div>
    );
};

export default ProductImageGallery;