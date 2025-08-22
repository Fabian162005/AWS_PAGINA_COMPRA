import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AppRoutes from "./routes/AppRoutes";
import Chatbot from "./components/chatbot/Chatbot";
import './App.css';

export default function App() {
  const location = useLocation();

const noNavbarFooterRoutes = [
  "/login",
  "/perfil",
  "/checkout",
  "/carrito"
];
  const hideNavbarFooter = noNavbarFooterRoutes.includes(location.pathname);

  return (
    <>
      {!hideNavbarFooter && <Navbar />}
      <AppRoutes />

      {/*Chatbot se muestra en todas las rutas excepto en login */}
      {!hideNavbarFooter && <Chatbot />}


      {location.pathname === "/" && <Footer />}
    </>
  );
}
