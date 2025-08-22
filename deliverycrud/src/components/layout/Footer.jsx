import React from 'react';

function Footer() {
    return (
        <footer className="w-full bg-black text-white py-12 px-6" id="contacto">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <img src="/img/logo%20quickdelivery.png" alt="Logo QuickDelivery" className="w-24 h-24 mb-4" />
                    <p className="text-sm text-gray-300">
                        Entregamos tus productos favoritos con rapidez, calidad y confianza.
                    </p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4 border-b border-gray-500 pb-2 text-white">
                        Contáctanos
                    </h3>
                    <div className="flex items-start gap-3">
                        <span className="text-white text-xl mt-1">✉️</span>
                        <div>
                            <p className="text-white">Correo:</p>
                            <p className="font-semibold">quickdelivery@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-700 mt-12 pt-4 text-center text-sm text-gray-400">
                © 2025 QUICKDELIVERY. Todos los derechos reservados.
            </div>
            <div className="h-4 bg-black"></div>
        </footer>
    );
}

export default Footer;
