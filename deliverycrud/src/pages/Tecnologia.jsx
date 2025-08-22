import React, { useState, useMemo } from 'react';
import useTecnologia from '../services/useTecnologia';
import ProductList from '../components/product/ProductList';

const Tecnologia = () => {
    const products = useTecnologia();
console.log("Productos en Tecnología:", products);

    const categories = useMemo(() => ['Todos', ...new Set(products.map(p => p.categoria))], [products]);
    const [selectedCategory, setSelectedCategory] = useState('Todos');

    const filteredProducts = useMemo(
        () => products.filter(p => p.nombre && p.precio && p.imgUrl),
        [products]
    );

    const filteredByCategory = useMemo(
        () => selectedCategory === 'Todos'
            ? filteredProducts
            : filteredProducts.filter(p => p.categoria === selectedCategory),
        [selectedCategory, filteredProducts]
    );

    return (
        <div className="max-w-7xl mx-auto p-6">
            {/* Categorías */}
            <div role="tablist" className="flex flex-wrap justify-center gap-4 mb-8">
                {categories.map(category => (
                    <button
                        key={category}
                        role="tab"
                        aria-selected={selectedCategory === category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-6 py-2 rounded-full border text-lg font-medium transition-transform duration-150
              ${selectedCategory === category
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-indigo-50 hover:text-indigo-700'}
              active:scale-95`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Lista de productos */}
            <ProductList products={filteredByCategory} />
        </div>
    );
};

export default Tecnologia;
