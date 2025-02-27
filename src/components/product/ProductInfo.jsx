'use client';
import { Button, Rate as Ratings, Card, Divider, Image } from 'antd';

import { Heart, ShoppingBag, Star } from 'lucide-react';

import { useState } from 'react';

const ProductInfo = () => {
  const images = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1505751171710-1f6d0ace5a85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1496957961599-e35b69ef5d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    'https://images.unsplash.com/photo-1528148343865-51218c4a13e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  ];

  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="">
      <div className="container mx-auto flex flex-wrap">
        {/* Product Images */}
        <div className="w-full md:w-2/5">
          {/* Main Image */}
          <div className="relative w-full h-[300px] sm:h-[400px]">
            <img
              src={mainImage}
              alt="Product"
              layout="fill"
              objectFit="cover"
              className="rounded-lg shadow-md"
              priority
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 justify-center overflow-x-auto">
            {images.map((img, index) => (
              <div key={index} className="relative size-16 sm:size-20">
                <img
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md cursor-pointer opacity-60 hover:opacity-100 transition duration-300"
                  onClick={() => setMainImage(img)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full md:w-3/5 px-4">
          <h2 className="text-xl font-bold">Premium Wireless Headphones</h2>
          <p className="text-gray-600 text-sm">SKU: WH1000XM4</p>
          <div className="my-4">
            <span className="text-2xl font-bold mr-2">$349.99</span>
            <span className="text-gray-500 line-through">$399.99</span>
          </div>
          <div className="flex items-center mb-4 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-lg" />
            ))}
            <span className="ml-2 text-gray-600">4.5 (120 reviews)</span>
          </div>
          <div>
            <span className="font-medium text-sm">Product Sort Description</span>
            <p className="text-gray-700 mb-6 text-sm">
              Experience premium sound quality and industry-leading noise cancellation with these wireless headphones.
            </p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="mb-6">
              <h3 className=" font-semibold mb-2">Sizes:</h3>
              <div className="flex space-x-2">
                <Button variant="secondary" size="sm">
                  XS
                </Button>
                <Button variant="secondary" size="sm">
                  SM
                </Button>
                <Button variant="secondary" size="sm">
                  M
                </Button>
                <Button variant="secondary" size="sm">
                  L
                </Button>
                <Button variant="secondary" size="sm">
                  XL
                </Button>
              </div>
            </div>
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Color:</h3>
              <div className="flex space-x-2">
                <Button className="w-8 h-8 bg-black "></Button>
                <Button className="w-8 h-8 bg-gray-300 "></Button>
                <Button className="w-8 h-8 bg-blue-500 "></Button>
              </div>
            </div>
          </div>
          <Card className="w-full p-0" styles={{ body: { padding: 0 } }}>
            <div className="px-0 py-4">
              <div className="px-4">
                <span className="">Product Description</span>
                <p className="text-gray-700 text-sm">
                  Experience premium sound quality and industry-leading noise cancellation with these wireless
                  headphones.
                </p>
              </div>
              <Divider className="my-4" />
              <div className="px-4">
                <span className="">Additional Information</span>
                <Card className="shadow-none w-fit mt-2" styles={{ body: { padding: 0 } }}>
                  <div className="flex border-b">
                    <div className="min-w-[200px] border-r px-4 text-sm py-2">Material composition</div>
                    <div className="px-4 text-sm py-2">60% Cotton, 40% Polyester</div>
                  </div>
                  <div className="flex border-b">
                    <div className="min-w-[200px] border-r px-4 py-2 text-sm">Pattern</div>
                    <div className="px-4 py-2 text-sm">Solid, Regular Fit, Short Sleeve</div>
                  </div>
                  <div className="flex">
                    <div className="min-w-[200px] border-r px-4  py-2 text-sm">Product</div>
                    <div className="px-4 py-2 text-sm">Cotton</div>
                  </div>
                </Card>
              </div>
              <Divider className="my-4" />
              <div className="px-4 w-full">
                <div className="w-1/2">
                  <Ratings
                    totalRatings={120}
                    rating={4.5}
                    ratingDistribution={[
                      { stars: 5, percentage: 70 },
                      { stars: 4, percentage: 17 },
                      { stars: 3, percentage: 8 },
                      { stars: 2, percentage: 4 },
                      { stars: 1, percentage: 1 },
                    ]}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
