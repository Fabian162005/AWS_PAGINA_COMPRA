import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from "./context/CartContext"; 
import { AuthProvider } from "./context/AuthContext.jsx";
import App from './App.jsx'; // 👈 IMPORTACIÓN CORRECTA
import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>  
        <App />
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
);
