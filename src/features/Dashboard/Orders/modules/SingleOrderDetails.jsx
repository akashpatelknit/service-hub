import { useState } from 'react'
import { ShoppingCartOutlined, HeartOutlined, StarFilled } from '@ant-design/icons'

const ProductPage = () => {
    const images = [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        'https://images.unsplash.com/photo-1505751171710-1f6d0ace5a85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        'https://images.unsplash.com/photo-1496957961599-e35b69ef5d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        'https://images.unsplash.com/photo-1528148343865-51218c4a13e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080'
    ]

    const [mainImage, setMainImage] = useState(images[0])

    return (
        <div className="bg-gray-100 py-8 px-4">
            <div className="container mx-auto flex flex-wrap">
                {/* Product Images */}
                <div className="w-full md:w-1/2 p-4">
                    <img
                        src={mainImage}
                        alt="Product"
                        className="w-full rounded-lg shadow-md"
                    />
                    <div className="flex gap-4 py-4 justify-center overflow-x-auto">
                        {images.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`Thumbnail ${index + 1}`}
                                className="size-16 sm:size-20 object-cover rounded-md cursor-pointer opacity-60 hover:opacity-100 transition duration-300"
                                onClick={() => setMainImage(img)}
                            />
                        ))}
                    </div>
                </div>

                {/* Product Details */}
                <div className="w-full md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold">Premium Wireless Headphones</h2>
                    <p className="text-gray-600">SKU: WH1000XM4</p>
                    <div className="my-4">
                        <span className="text-2xl font-bold mr-2">$349.99</span>
                        <span className="text-gray-500 line-through">$399.99</span>
                    </div>
                    <div className="flex items-center mb-4 text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                            <StarFilled
                                key={i}
                                className="text-lg"
                            />
                        ))}
                        <span className="ml-2 text-gray-600">4.5 (120 reviews)</span>
                    </div>
                    <p className="text-gray-700 mb-6">
                        Experience premium sound quality and industry-leading noise cancellation with these wireless headphones.
                    </p>

                    <div className="mb-6">
                        <h3 className="text-lg font-semibold mb-2">Color:</h3>
                        <div className="flex space-x-2">
                            <button className="w-8 h-8 bg-black rounded-full"></button>
                            <button className="w-8 h-8 bg-gray-300 rounded-full"></button>
                            <button className="w-8 h-8 bg-blue-500 rounded-full"></button>
                        </div>
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="quantity"
                            className="block text-sm font-medium text-gray-700 mb-1">
                            Quantity:
                        </label>
                        <input
                            type="number"
                            id="quantity"
                            name="quantity"
                            min="1"
                            defaultValue="1"
                            className="w-12 text-center rounded-md border-gray-300 shadow-sm"
                        />
                    </div>

                    <div className="flex space-x-4 mb-6">
                        <button className="bg-indigo-600 flex items-center gap-2 text-white px-6 py-2 rounded-md hover:bg-indigo-700">
                            <ShoppingCartOutlined className="text-lg" /> Add to Cart
                        </button>
                        <button className="bg-gray-200 flex items-center gap-2 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-300">
                            <HeartOutlined className="text-lg" /> Wishlist
                        </button>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
                        <ul className="list-disc list-inside text-gray-700">
                            <li>Industry-leading noise cancellation</li>
                            <li>30-hour battery life</li>
                            <li>Touch sensor controls</li>
                            <li>Speak-to-chat technology</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductPage
