import { useLocation, useNavigate } from "react-router-dom";
import { FaSearch, FaTimes, FaSpinner } from "react-icons/fa";
import { motion } from "framer-motion";
import ProductCard from "../product/ProductCard";
import { useEffect, useState } from "react";
import useProducts from "../../services/useProducts";
import Footer from "./Footer";

function Busqueda() {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get("query");
    const [searchInput, setSearchInput] = useState(query || "");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const allProducts = useProducts();

    // Búsqueda de productos
    useEffect(() => {
        if (query) {
            fetchResults(query);
        }
    }, [query, allProducts]);

    const fetchResults = (searchTerm) => {
        setLoading(true);
        setError(null);
        try {
            // Filtrar productos que coincidan con la búsqueda
            const filtered = allProducts.filter(product =>
                product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
            );

            setResults(filtered);
        } catch (err) {
            setError("Error al cargar los resultados");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const searchTerm = searchInput.trim();
        if (searchTerm) {
            navigate(`/busqueda?query=${encodeURIComponent(searchTerm)}`);
        }
    };

    const clearSearch = () => {
        setSearchInput("");
        setResults([]);
        navigate("/busqueda");
    };

    const handleAddToCart = (product) => {
        console.log("Añadir al carrito:", product);
        // Aquí implementarías la lógica para añadir al carrito
    };

    return (
    <div className="flex flex-col min-h-screen bg-gray-50">
        <div className="flex-1 py-6 px-2 sm:py-8 sm:px-4 lg:px-8">
            <div className="max-w-3xl sm:max-w-5xl lg:max-w-7xl mx-auto">
                        {/* Barra de búsqueda */}
                        <div className="mb-6 sm:mb-10">
                            <form onSubmit={handleSearch} className="relative w-full max-w-full sm:max-w-2xl mx-auto">
                                <div className="flex flex-col sm:flex-row shadow-sm rounded-lg overflow-hidden">
                                    <input
                                        type="text"
                                        value={searchInput}
                                        onChange={(e) => setSearchInput(e.target.value)}
                                        placeholder="Buscar productos..."
                                        className="w-full px-4 py-2 sm:px-5 sm:py-3 focus:outline-none border border-gray-300 rounded-t-lg sm:rounded-t-none sm:rounded-l-lg"
                                    />
                                    <button
                                        type="submit"
                                        className="bg-blue-600 text-white px-4 py-2 sm:px-6 sm:py-3 font-medium hover:bg-blue-700 transition-colors w-full sm:w-auto"
                                    >
                                        <FaSearch className="inline mr-2" />
                                        Buscar
                                    </button>
                                </div>
                                {searchInput && (
                                    <button
                                        type="button"
                                        onClick={clearSearch}
                                        className="absolute right-4 top-2 sm:right-32 sm:top-1/2 sm:transform sm:-translate-y-1/2 text-gray-500 hover:text-gray-700"
                                        aria-label="Limpiar búsqueda"
                                    >
                                        <FaTimes />
                                    </button>
                                )}
                            </form>
                        </div>

                        {/* Resultados */}
                        {loading ? (
                            <div className="text-center py-16 sm:py-20">
                                <div className="inline-flex items-center">
                                    <FaSpinner className="animate-spin mr-3 text-blue-600 text-xl sm:text-2xl" />
                                    <span className="text-gray-600 text-base sm:text-lg">Buscando productos...</span>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="text-center py-8 sm:py-12 text-red-500 text-base sm:text-lg">
                                {error}
                            </div>
                        ) : query ? (
                            <>
                                <h1 className="text-xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-8 text-center sm:text-left">
                                    Resultados para: <span className="text-blue-600 break-all">"{query}"</span>
                                </h1>

                                {results.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                                        {results.map((product) => (
                                            <motion.div
                                                key={product.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <ProductCard 
                                                    product={product} 
                                                    onAddToCart={handleAddToCart} 
                                                />
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 sm:py-12">
                                        <h3 className="text-base sm:text-xl font-medium text-gray-700 mb-2">
                                            No se encontraron resultados para <span className="break-all">"{query}"</span>
                                        </h3>
                                        <p className="text-gray-500 text-sm sm:text-base">
                                            Intenta con diferentes términos de búsqueda
                                        </p>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-8 sm:py-12">
                                <h3 className="text-base sm:text-xl font-medium text-gray-700 mb-2">
                                    Busca productos en nuestro catálogo
                                </h3>
                                <p className="text-gray-500 text-sm sm:text-base">
                                    Escribe en la barra de búsqueda para encontrar lo que necesitas
                                </p>
                            </div>
                        )}
                    </div>
                </div>
                <Footer />
            </div>
    );
}

export default Busqueda;