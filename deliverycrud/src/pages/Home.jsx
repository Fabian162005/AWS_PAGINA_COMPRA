import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShoppingBag, Star, Truck, Shield, RotateCw, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Datos de productos
  const products = [
    {
      id: 1,
      name: "Vestido Floral Veraniego",
      price: 59.99,
      oldPrice: 79.99,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
      rating: 4.8,
      category: "Vestidos"
    },
  ];

  // Slides del carrusel
  const slides = [
    {
      title: "Nueva Colección Primavera-Verano",
      subtitle: "Descubre las últimas tendencias en moda femenina",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
      cta: "Comprar ahora",
      bg: "linear-gradient(to right, rgba(11, 123, 175, 0.8), rgba(93, 75, 168, 0.8), rgba(197, 12, 158, 0.8))"
    },
    {
      title: "Hasta 50% de Descuento",
      subtitle: "En toda nuestra colección de vestidos",
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1773&q=80",
      cta: "Ver ofertas",
      bg: "linear-gradient(to right, rgba(197, 12, 158, 0.8), rgba(11, 123, 175, 0.8), rgba(93, 75, 168, 0.8))"
    },
    {
      title: "Envío Gratis en Todas las Compras",
      subtitle: "Solo por tiempo limitado",
      image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80",
      cta: "Descubrir más",
      bg: "linear-gradient(to right, rgba(93, 75, 168, 0.8), rgba(197, 12, 158, 0.8), rgba(11, 123, 175, 0.8))"
    }
  ];


const categories = [
  {
    name: "Vestidos",
    path: "/vestidos",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    items: "125 productos"
  }
];

  // Efecto para el carrusel automático
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentSlide, slides.length]);

  // Efecto para animación de aparición
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Función para cambiar slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section con Carrusel */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full"
            style={{
              background: `${slides[currentSlide].bg}, url(${slides[currentSlide].image}) center/cover`
            }}
          >
            <div className="absolute inset-0 bg-black/20"></div>
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            {slides[currentSlide].title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl mb-8 max-w-2xl"
          >
            {slides[currentSlide].subtitle}
          </motion.p>
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-[#ec4899] hover:bg-[#db2777] text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300 shadow-lg"
          >
            {slides[currentSlide].cta}
          </motion.button>
        </div>

        {/* Controles del carrusel */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 text-white p-2 rounded-full backdrop-blur-sm z-20">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 text-white p-2 rounded-full backdrop-blur-sm z-20">
          <ChevronRight size={24} />
        </button>

        {/* Indicadores */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full ${currentSlide === index ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-r from-[#0B7BAF] to-[#5D4BA8] p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Truck size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Envío Gratis</h3>
              <p className="text-gray-600">En compras superiores a $50</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-[#5D4BA8] to-[#C50C9E] p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <RotateCw size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Devoluciones</h3>
              <p className="text-gray-600">30 días para devoluciones</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-[#C50C9E] to-[#0B7BAF] p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Pago Seguro</h3>
              <p className="text-gray-600">Transacciones 100% seguras</p>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-r from-[#0B7BAF] to-[#C50C9E] p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Hecho con Amor</h3>
              <p className="text-gray-600">Diseños exclusivos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías */}
<section className="py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-bold text-center mb-12">Nuestras Categorías</h2>

    <div className="flex justify-center">
      {categories.map((category, index) => (
        <Link key={index} to={category.path} className="w-full max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer"
          >
            <img 
              src={category.image} 
              alt={category.name}
              className="w-full h-[450px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-4xl font-bold">{category.name}</h3>
              <p className="text-gray-200 text-lg">{category.items}</p>
            </div>
          </motion.div>
        </Link>
      ))}
    </div>
  </div>
</section>


   {/* Productos Destacados */}
<section className="py-16 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold mb-4">Productos Destacados</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Descubre nuestras prendas más populares y trending en la temporada
      </p>
    </div>

    <div className="flex flex-wrap justify-center gap-8">
      {products.map((product) => (
        <motion.div
          key={product.id}
          whileHover={{ y: -5 }}
          className="bg-white rounded-xl shadow-md overflow-hidden group w-full sm:w-[300px] md:w-[260px] lg:w-[250px]"
        >
          <div className="relative overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Heart size={20} className="text-gray-600" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
                <span className="text-white text-sm ml-2">
                  {product.rating}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <p className="text-gray-500 text-sm">{product.category}</p>
            <h3 className="font-semibold text-lg mt-1 mb-2">{product.name}</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-[#C50C9E] font-bold">
                  ${product.price}
                </span>
                <span className="text-gray-400 line-through text-sm">
                  ${product.oldPrice}
                </span>
              </div>
              <button className="bg-[#ec4899] hover:bg-[#169e34] text-white p-2 rounded-full transition-colors duration-300">
                <ShoppingBag size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>


          <div className="text-center mt-12">
            <Link to="/vestidos">
            <button className="bg-gradient-to-r from-[#0B7BAF] to-[#C50C9E] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg">
                Ver Todos los Productos
            </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16" style={{
        background: "linear-gradient(to right, rgba(11, 123, 175, 0.1), rgba(93, 75, 168, 0.1), rgba(197, 12, 158, 0.1))"
      }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Suscríbete a Nuestro Newsletter</h2>
          <p className="text-gray-600 mb-8">Recibe las últimas tendencias, novedades y ofertas exclusivas directamente en tu email.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              placeholder="Tu correo electrónico" 
              className="px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ec4899] flex-grow max-w-md"
            />
            <button className="bg-[#ec4899] hover:bg-[#db2777] text-white font-semibold py-3 px-8 rounded-full transition-colors duration-300 whitespace-nowrap">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Moon Fashion<span className="text-[#ec4899]">🌸</span></h3>
              <p className="text-gray-400">Tu tienda de moda femenina con las últimas tendencias y diseños exclusivos.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Productos</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Categorías</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Ofertas</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Atención al Cliente</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contacto</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Devoluciones</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <address className="text-gray-400 not-italic">
                <p>Av. de la Moda 123</p>
                <p>Buenos Aires, Argentina</p>
                <p className="mt-2">info@moonfashion.com</p>
                <p>+54 11 2345-6789</p>
              </address>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 Moon Fashion. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;