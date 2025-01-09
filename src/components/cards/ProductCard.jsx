import React from 'react'

const ProductCard = ({ imageUrl, discount, title, price, originalPrice, rating, reviews, starImageUrl }) => {
    return (
        <div className="relative flex w-full max-w-xs flex-col overflow-hidden rounded-lg border border-gray-100 bg-white shadow-md">
            <a
                className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl"
                href="#">
                <img
                    className="object-cover"
                    src={imageUrl}
                    alt="product image"
                />
                {discount && (
                    <span className="absolute top-0 left-0 m-2 rounded-full bg-black px-2 text-center text-sm font-medium text-white">
                        {discount}% OFF
                    </span>
                )}
            </a>
            <div className="mt-4 px-5 pb-5">
                <a href="#">
                    <h5 className="text-xl tracking-tight text-slate-900">{title}</h5>
                </a>
                <div className="mt-2 mb-5 flex items-center justify-between">
                    <p>
                        <span className="text-3xl font-bold text-slate-900">${price}</span>
                        {originalPrice && <span className="text-sm text-slate-900 line-through">${originalPrice}</span>}
                    </p>
                    <div className="flex items-center">
                        {Array.from({ length: 5 }, (_, i) => (
                            <img
                                key={i}
                                src={starImageUrl}
                                alt={`star-${i}`}
                                className={`h-5 w-5 ${i < rating ? '' : 'opacity-25'}`}
                            />
                        ))}
                        <span className="mr-2 ml-3 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">{reviews}</span>
                    </div>
                </div>
                <a
                    href="#"
                    className="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300">
                    <img
                        src="/path-to-cart-icon.png"
                        alt="cart-icon"
                        className="mr-2 h-6 w-6"
                    />
                    Add to cart
                </a>
            </div>
        </div>
    )
}

export default ProductCard
