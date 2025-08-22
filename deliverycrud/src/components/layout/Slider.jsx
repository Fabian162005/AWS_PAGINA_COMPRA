import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useSliderImages from '../../hook/useSliderImagen';

const Slider = () => {
    const images = useSliderImages();
    const [current, setCurrent] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadingError, setLoadingError] = useState(false);

    // Precargar imágenes
    useEffect(() => {
        if (images.length === 0) return;

        let loadedCount = 0;
        const totalImages = images.length;

        const loadImage = (src) => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === totalImages) {
                        setImagesLoaded(true);
                    }
                    resolve();
                };
                img.onerror = () => {
                    console.error(`Error loading image: ${src}`);
                    setLoadingError(true);
                    reject();
                };
                img.src = src;
            });
        };

        const loadAllImages = async () => {
            try {
                await Promise.all(images.map(img => loadImage(img.url)));
            } catch (error) {
                console.error('Error loading images:', error);
                setLoadingError(true);
            }
        };

        loadAllImages();
    }, [images]);

    const nextSlide = () => {
        if (isTransitioning || !imagesLoaded) return;
        setIsTransitioning(true);
        setCurrent((prev) => (prev + 1) % images.length);
        setTimeout(() => setIsTransitioning(false), 500);
    };

    const prevSlide = () => {
        if (isTransitioning || !imagesLoaded) return;
        setIsTransitioning(true);
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
        setTimeout(() => setIsTransitioning(false), 500);
    };

    // Auto slide cada 7s
    useEffect(() => {
        if (!imagesLoaded) return;
        
        const interval = setInterval(() => {
            if (!isTransitioning) {
                nextSlide();
            }
        }, 7000);
        return () => clearInterval(interval);
    }, [isTransitioning, imagesLoaded]);

    if (images.length === 0) return null;

    return (
        <div className="relative w-full overflow-hidden h-[350px] md:h-[550px] lg:h-[650px] transition-all duration-700 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl shadow-2xl" style={{ zIndex: 1 }}>
            {/* Overlay con gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
            
            {/* Estado de carga */}
            {!imagesLoaded && !loadingError && (
                <div className="absolute inset-0 flex items-center justify-center z-20 bg-gray-900/80 backdrop-blur-sm rounded-xl">
                    <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-14 w-14 border-t-2 border-b-2 border-blue-500 mb-3"></div>
                        <p className="text-white text-sm font-medium">Cargando imágenes...</p>
                    </div>
                </div>
            )}

            {/* Mensaje de error */}
            {loadingError && (
                <div className="absolute inset-0 flex items-center justify-center z-20 bg-gray-900/90 backdrop-blur-sm rounded-xl">
                    <div className="text-center p-6 bg-gray-800/90 rounded-lg max-w-md mx-4">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>
                        <p className="text-gray-200 text-lg font-medium mb-2">Error al cargar las imágenes</p>
                        <p className="text-gray-400 text-sm mb-4">Por favor, intenta recargar la página.</p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
                        >
                            Reintentar
                        </button>
                    </div>
                </div>
            )}

            {/* Imagen actual */}
            <div className="relative w-full h-full flex items-center justify-center">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                            index === current && imagesLoaded
                                ? 'opacity-100 scale-100'
                                : 'opacity-0 scale-110'
                        }`}
                    >
                        <div className="w-full h-full flex items-center justify-center p-4">
                            <img
                                src={image.url}
                                alt={image.title || `Imagen ${index + 1}`}
                                className="max-w-full max-h-full object-contain rounded-lg"
                                onError={() => setLoadingError(true)}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Botones de navegación */}
            {imagesLoaded && !loadingError && (
                <>
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 text-white bg-black/30 hover:bg-black/50 p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-white/20 shadow-lg hover:scale-110"
                        aria-label="Anterior"
                    >
                        <ChevronLeft size={32} />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 text-white bg-black/30 hover:bg-black/50 p-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-white/20 shadow-lg hover:scale-110"
                        aria-label="Siguiente"
                    >
                        <ChevronRight size={32} />
                    </button>

                    {/* Indicadores */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    if (!isTransitioning) {
                                        setIsTransitioning(true);
                                        setCurrent(index);
                                        setTimeout(() => setIsTransitioning(false), 500);
                                    }
                                }}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    current === index
                                        ? 'bg-white scale-125 shadow-md'
                                        : 'bg-white/40 hover:bg-white/60'
                                }`}
                                aria-label={`Ir a slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Contador de imágenes */}
                    <div className="absolute top-4 right-4 z-30 bg-black/40 text-white text-xs font-medium px-2.5 py-1.5 rounded-full backdrop-blur-sm">
                        {current + 1} / {images.length}
                    </div>

                    {/* Título de la imagen si está disponible */}
                    {images[current]?.title && (
                        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 bg-black/40 text-white text-sm font-medium px-4 py-2 rounded-lg backdrop-blur-sm max-w-md text-center">
                            {images[current].title}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Slider;