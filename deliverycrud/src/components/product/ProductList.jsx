import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onAddToCart }) => {
    if (products.length === 0) {
        return (
            <div className="pt-24">
                <p className="text-center text-[#2563eb]">No hay productos disponibles.</p>
            </div>
        );
    }

    return (
        <div className="pt-1">
            <div className="grid md:grid-cols-3 gap-6">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;