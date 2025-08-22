import { Outlet } from "react-router-dom";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  const isActiveLink = (path) => {
    return location.pathname === `/admin/${path}` || location.pathname.endsWith(path);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Overlay para móvil */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-gray-900 bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      
      {/* Sidebar con gradiente igual al Navbar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 
        bg-gradient-to-b from-[#0B7BAF] via-[#5D4BA8] to-[#d67fc3] 
        text-white transform transition-transform duration-300 ease-in-out 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 flex flex-col shadow-xl`}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-lg font-bold">Moon Admin</h1>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="text-white/80 lg:hidden hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex-1 py-5 overflow-y-auto">
          <nav className="px-4 space-y-2">
            <Link 
              to="add-product" 
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 
                ${isActiveLink('add-product') 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Agregar Producto
            </Link>
            
            <Link 
              to="manage-products" 
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 
                ${isActiveLink('manage-products') 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Gestionar Productos
            </Link>
          </nav>
        </div>
        
        {/* Usuario abajo */}
        <div className="p-4 border-t border-white/20">
          <div className="flex items-center px-4 py-3">
            <img
              className="w-10 h-10 rounded-full border-2 border-white/50"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
              alt="Admin User"
            />
            <div className="ml-3">
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs font-medium text-white/70">Administrador</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 overflow-auto lg:ml-0">
        {/* Header */}
        <header className="bg-gradient-to-r from-[#0B7BAF] via-[#5D4BA8] to-[#d67fc3] shadow-md">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="mr-2 text-white/80 lg:hidden hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-xl font-semibold text-white">Panel de Administración</h1>
            </div>
          </div>
        </header>

        {/* Contenido dinámico */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
