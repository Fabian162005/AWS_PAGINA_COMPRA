/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, ShoppingCart, User } from 'lucide-react';
import { FaSearch } from 'react-icons/fa';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { motion } from 'framer-motion';
import Cart from '../../pages/Cart';
import MobileMenu from './MobileMenu';
import { useAuth } from '../../context/AuthContext';
import Chatbot from '../chatbot/Chatbot';

const categories = [
    { label: '📱 Tecnologia', path: '/tecnologia' },
    { label: '🍔 Comida', path: '/comida' },
    { label: '🐶 Mascotas', path: '/mascotas' },
    { label: '💊 Farmacia', path: '/farmacia' },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    const toggleMenu = () => setMenuOpen(!menuOpen);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/busqueda?query=${encodeURIComponent(searchQuery.trim())}`);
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

    // Rutas donde se debe mostrar el Chatbot
    const chatbotVisibleRoutes = ['/', '/tecnologia', '/comida', '/mascotas', '/farmacia', '/busqueda'];
    const showChatbot = chatbotVisibleRoutes.includes(location.pathname);

    return (
        <header className="bg-[#2563eb] shadow-2xl w-full transition-all duration-300" style={{ width: '100vw', maxWidth: '100%' }}>
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20" style={{ width: '100%' }}>
                {/* Botón de menú siempre visible */}
                <button onClick={toggleMenu} className="text-white text-2xl mr-7 hover:text-gray-200 transition drop-shadow-lg"><Menu /></button>

                <Link to="/" className="text-2xl font-bold flex items-center gap-1">
                    <span className="text-white">QuickDelivery</span>
                </Link>

                {/* Buscador solo en desktop */}
                <motion.div
                    className="hidden md:flex items-center w-80 bg-white/10 rounded-full px-4 py-2 shadow-inner"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <form onSubmit={handleSearch} className="flex items-center w-full">
                        <FaSearch className="text-white cursor-pointer font-bold hover:text-gray-200" onClick={handleSearch} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar productos..."
                            className="bg-transparent w-full outline-none ml-2 text-white placeholder-white font-bold"
                        />
                    </form>
                </motion.div>

                {/* Iconos solo en mobile */}
                <div className="flex items-center space-x-4 md:hidden">
                    <form onSubmit={handleSearch} className="flex items-center">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar..."
                            className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 text-white placeholder-white w-32 font-bold"
                        />
                        <FaSearch className="w-5 h-5 text-white ml-2 cursor-pointer hover:text-gray-200" onClick={handleSearch} />
                    </form>
                    <Link to={user ? "/perfil" : "/login"}>
                        <User className="w-5 h-5 text-white hover:text-gray-200" />
                    </Link>
                    <button onClick={() => setShowCart(true)}>
                        <ShoppingCart className="w-5 h-5 text-white hover:text-gray-200" />
                    </button>
                </div>

                {/* Menú de categorías y otros iconos en desktop */}
                <nav className="hidden md:flex items-center space-x-6">
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                            <button className="text-white hover:text-gray-200 transition drop-shadow-lg">Categorías</button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                            <DropdownMenu.Content className="bg-white text-[#2563eb] shadow-lg rounded p-2 space-y-1 text-sm border border-gray-200 z-[100]">
                                {categories.map((cat) => (
                                    <DropdownMenu.Item
                                        key={cat.label}
                                        className="px-3 py-1 hover:bg-gray-100 cursor-pointer rounded transition"
                                        onSelect={() => navigate(cat.path)}
                                    >
                                        {cat.label}
                                    </DropdownMenu.Item>
                                ))}
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>

                    <Link to={user ? "/perfil" : "/login"}>
                        <User className="w-5 h-5 text-white hover:text-gray-200 transition" />
                    </Link>

                    <button onClick={() => setShowCart(true)}>
                        <ShoppingCart className="w-5 h-5 text-white hover:text-gray-200 transition" />
                    </button>
                </nav>
            </div>

            <Cart isOpen={showCart} onClose={() => setShowCart(false)} />
            <MobileMenu
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                categories={categories}
                user={user}
                handleLogout={logout}
            />
            {showChatbot && <Chatbot cartOpen={showCart} />}
        </header>
    );
};

export default Navbar;