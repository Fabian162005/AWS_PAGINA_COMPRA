/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import useProducts from '../services/useProducts';  // 👈 aquí el hook unificado
import RelatedProducts from '../components/product/RelatedProducts';

const ProductDetails = () => {
    const navigate = useNavigate();
    // const { id } = useParams();
    const { categoria, id } = useParams();
    const products = useProducts();  // 👈 obtiene todos los productos de todas las categorías
    const [showMsg, setShowMsg] = useState(false);

    if (products.length === 0)
        return (
            <p className="text-center text-gray-500 mt-10 animate-pulse">
                Cargando producto...
            </p>
        );

    // const product = products.find(p => p.id === Number(id));
    const product = products.find(p => p.id === Number(id) && p.categoria === categoria);

    if (!product)
        return (
            <p className="text-center text-gray-600 mt-10">Producto no encontrado 😥</p>
        );

    return (
        <motion.div
            className="max-w-3xl mx-auto p-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="relative">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-4 left-4 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition z-10"
                >
                    <ArrowLeft size={20} />
                </button>

                <span className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full shadow">
                    Nuevo
                </span>

                <img
                    src={product.imgUrl}
                    alt={product.nombre}
                    className="w-full h-80 object-cover rounded-2xl mb-6"
                />
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.nombre}</h1>
            <p className="text-indigo-600 text-2xl font-semibold mb-6">S/ {product.precio}</p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">{product.descripcion}</p>

            {/* Mensaje piolín */}
            {showMsg && (
                <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg font-semibold text-lg z-50 animate-bounce">
                    ¡Producto agregado al carrito!
                </div>
            )}

            <button
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 shadow active:scale-95 mb-4"
                onClick={() => {
                    setShowMsg(true);
                    setTimeout(() => setShowMsg(false), 1800);
                    // Aquí deberías llamar a tu función real para agregar al carrito
                }}
            >
                Agregar al carrito 🛒
            </button>

            <RelatedProducts
                products={products}
                currentCategory={product.categoria}
                currentProductId={product.id}
            />
        </motion.div>
    );
};

export default ProductDetails;
