import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Vestidos from "../pages/Vestidos";
import ProductDetails from "../pages/ProductDetails";
import Blusas from "../pages/Blusas";
import Faldas from "../pages/Faldas";
import Accesorios from "../pages/accesorios";
import Perfil from "../pages/Perfil";
import Login from "../pages/Login";
import Register from "../pages/Register";  // ✅ Agregado
import Checkout from "../pages/Checkout";
import Busqueda from "../components/layout/Busqueda";
import PrivateRoute from "../components/auth/PrivateRoute";

// ✅ Admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import AddProduct from "../pages/admin/AddProduct";
import ManageProducts from "../pages/admin/ManageProducts";

function AppRoutes() {
    return (
        <Routes>
            {/* 🔹 Página principal */}
            <Route path="/" element={<Home />} />

            {/* 🔹 Catálogo */}
            <Route path="/vestidos" element={<Vestidos />} />
            <Route path="/blusas" element={<Blusas />} />
            <Route path="/faldas" element={<Faldas />} />
            <Route path="/accesorios" element={<Accesorios />} />
            <Route path="/products/:categoria/:id" element={<ProductDetails />} />            

            {/* 🔹 Búsqueda y Login */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} /> {/* ✅ Agregado */}
            <Route path="/busqueda" element={<Busqueda />} />

            {/* 🔹 Rutas protegidas */}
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

            {/* 🔹 Admin */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/add-product" element={<AddProduct />} />
            <Route path="/admin/manage-products" element={<ManageProducts />} />
        </Routes>
    );
}

export default AppRoutes;
