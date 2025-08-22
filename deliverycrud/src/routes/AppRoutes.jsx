import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Comida from "../pages/Comida";
import ProductDetails from "../pages/ProductDetails";
import Tecnologia from "../pages/Tecnologia";
import Farmacia from "../pages/Farmacia";
import Mascotas from "../pages/Mascotas";
import Perfil from "../pages/Perfil";
import Login from "../pages/Login";
import Checkout from "../pages/Checkout";
import Busqueda from "../components/layout/Busqueda";
import PrivateRoute from "../components/auth/PrivateRoute"; // <-- Agrega esto

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/comida" element={<Comida />} />
            <Route path="/tecnologia" element={<Tecnologia />} />
            <Route path="/farmacia" element={<Farmacia />} />
            <Route path="/login" element={<Login />} />
            <Route path="/mascotas" element={<Mascotas />} />
            <Route path="/products/:categoria/:id" element={<ProductDetails />} />            
            <Route path="/busqueda" element={<Busqueda />} />

            {/* Rutas protegidas */}
            <Route
                path="/perfil"
                element={
                    <PrivateRoute>
                        <Perfil />
                    </PrivateRoute>
                }
            />
            <Route
                path="/checkout"
                element={
                    <PrivateRoute>
                        <Checkout />
                    </PrivateRoute>
                }
            />
        </Routes>
    );
}

export default AppRoutes;