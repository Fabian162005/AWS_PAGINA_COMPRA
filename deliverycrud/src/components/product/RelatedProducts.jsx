// RelatedProducts.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const RelatedProducts = ({ products, currentCategory, currentProductId }) => {
    const relatedProducts = products.filter(
        p => p.categoria === currentCategory && p.id !== currentProductId
    );

    if (relatedProducts.length === 0) return null;

    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                También podría interesarte:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedProducts.map((product, index) => (
                    <div
                        key={`${product.id}-${index}`}
                        className="border rounded-xl overflow-hidden shadow hover:scale-105 transition flex flex-col"
                    >
                        <Link to={`/products/${product.categoria}/${product.id}`} className="block flex-grow">
                            <img
                                src={product.imgUrl}
                                alt={product.nombre}
                                className="h-40 w-full object-cover"
                            />
                            <div className="p-3">
                                <h4 className="text-gray-800 font-medium">{product.nombre}</h4>
                                <p className="text-indigo-600 font-semibold">S/ {product.precio}</p>
                            </div>
                        </Link>
                        <div className="p-3 pt-0">
                            <Link
                                to={`/products/${product.categoria}/${product.id}`}
                                className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
                            >
                                Ver detalles
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;

