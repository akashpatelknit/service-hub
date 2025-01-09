import React from 'react'
import ProductCard from '../../../components/cards/ProductCard'

const ProductList = () => {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 16
            }}>
            {[1, 2, 3, 4, 5].map((item, index) => (
                <ProductCard
                    imageUrl="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
                    discount={39}
                    title="Nike Air MX Super 2500 - Red"
                    price={449}
                    originalPrice={699}
                    rating={5}
                    reviews="5.0"
                    starImageUrl="/path-to-star-image.png"
                    key={index}
                />
            ))}
        </div>
    )
}

export default ProductList
