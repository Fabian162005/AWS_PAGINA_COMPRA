/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, ShoppingCart, User, X, Search } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { motion, AnimatePresence } from 'framer-motion';
import Cart from '../../pages/Cart';
import MobileMenu from './MobileMenu';
import { useAuth } from '../../context/AuthContext';

const categories = [
    { label: '👗 Vestidos', path: '/tecnologia' },
    { label: ' Blusa', path: '/comida' },
    { label: ' Faldas', path: '/mascotas' },
    { label: '📿 Accesorios', path: '/farmacia' },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchExpanded, setSearchExpanded] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    const toggleMenu = () => setMenuOpen(!menuOpen);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/busqueda?query=${encodeURIComponent(searchQuery.trim())}`);
            setSearchExpanded(false);
        }
    };

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
        return () => (document.body.style.overflow = 'auto');
    }, [menuOpen]);

    // Rutas donde se debe mostrar el Navbar
    const visibleRoutes = ['/', '/tecnologia', '/comida', '/mascotas', '/farmacia', '/busqueda', '/checkout'];
    if (!visibleRoutes.includes(location.pathname)) {
        return null;
    }

    return (
        <header className="bg-gradient-to-r from-[#0B7BAF] via-[#5D4BA8] to-[#d67fc3] shadow-xl w-full transition-all duration-300 sticky top-0 z-50" style={{ width: '100vw', maxWidth: '100%' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16" style={{ width: '100%' }}>
                {/* Logo y menú móvil */}
                <div className="flex items-center">


                    <Link to="/" className="text-2xl font-bold flex items-center">
                        <span className="text-white bg-[#0B7BAF] px-3 py-1 rounded-lg shadow-md">Moon </span>
                        <span className="text-white bg-[#C50C9E] px-3 py-1 rounded-r-lg ml-0.5 shadow-md">Fashion</span>
                    </Link>
                </div>

                {/* Categorías en desktop */}
                <nav className="hidden md:flex items-center space-x-1">
                    {categories.map((cat) => (
                        <motion.button
                            key={cat.label}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate(cat.path)}
                            className="text-white hover:bg-[#5D4BA8] px-4 py-2 rounded-lg transition font-medium text-sm"
                        >
                            {cat.label}
                        </motion.button>
                    ))}
                </nav>

       

                {/* Botones de acción */}
                <div className="flex items-center space-x-4 md:space-x-6">
                    {/* Botón de búsqueda móvil */}
                    <button 
                        onClick={() => setSearchExpanded(true)}
                        className="md:hidden text-white p-2 rounded-lg hover:bg-[#5D4BA8] transition"
                    >
                        <Search size={20} />
                    </button>

                    {/* Iconos de usuario y carrito */}
                    <Link to={user ? "/perfil" : "/login"} className="text-white p-2 rounded-lg hover:bg-[#5D4BA8] transition hidden sm:block">
                        <User size={20} />
                    </Link>

                    <button 
                        onClick={() => setShowCart(true)} 
                        className="relative text-white p-2 rounded-lg hover:bg-[#b5a8e7] transition"
                    >
                        <ShoppingCart size={20} />
                        <span className="absolute -top-1 -right-1 bg-white text-[#dd9ccf] rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shadow-md">
                            3
                        </span>
                    </button>
                </div>

                {/* Buscador móvil expandible */}
                <AnimatePresence>
                    {searchExpanded && (
                        <motion.div 
                            className="md:hidden absolute left-0 top-0 w-full h-full bg-gradient-to-r from-[#0B7BAF] via-[#5D4BA8] to-[#C50C9E] flex items-center px-4 z-10"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            <form onSubmit={handleSearch} className="flex items-center w-full">
                                <button 
                                    type="button" 
                                    onClick={() => setSearchExpanded(false)}
                                    className="text-white mr-2"
                                >
                                    <X size={20} />
                                </button>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Buscar productos..."
                                    className="bg-white/20 rounded-full px-4 py-2 text-white placeholder-white/80 w-full outline-none font-medium"
                                    autoFocus
                                />
                                <button type="submit" className="text-white ml-2">
                                    <Search size={20} />
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <Cart isOpen={showCart} onClose={() => setShowCart(false)} />
            <MobileMenu
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                categories={categories}
                user={user}
                handleLogout={logout}
            />
        </header>
    );
};

export default Navbar;