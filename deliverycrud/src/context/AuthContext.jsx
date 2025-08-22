import React, { createContext, useState, useEffect, useContext } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem("token") || null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const verifyToken = async () => {
        const storedToken = localStorage.getItem("token");
        console.log("Token almacenado:", storedToken);
        
        if (!storedToken) {
            console.log("No hay token almacenado");
            setLoading(false);
            return;
        }

        try {
            console.log("Intentando verificar token...");
            // Primero probamos si el servidor está respondiendo
            const testRes = await fetch("http://localhost:8000/");
            console.log("Test de servidor:", testRes.status);

            const res = await fetch("http://localhost:8000/api/users/verify", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${storedToken}`
                }
            });

            console.log("Respuesta del servidor:", res.status);
            
            if (res.status === 404) {
                console.log("La ruta no existe, intentando con ruta alternativa...");
                // Intentamos con una ruta alternativa
                const altRes = await fetch("http://localhost:8000/api/users/profile", {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${storedToken}`
                    }
                });
                
                if (altRes.ok) {
                    const data = await altRes.json();
                    setUser(data.user);
                    setToken(storedToken);
                    setError(null);
                    setLoading(false);
                    return;
                }
            }

            const data = await res.json();
            console.log("Datos recibidos:", data);

            if (res.ok) {
                setUser(data.user);
                setToken(storedToken);
                setError(null);
            } else {
                console.log("Token inválido o expirado");
                localStorage.removeItem("token");
                setToken(null);
                setUser(null);
                setError("Sesión expirada. Por favor, inicia sesión nuevamente.");
            }
        } catch (error) {
            console.error("Error completo:", error);
            localStorage.removeItem("token");
            setToken(null);
            setUser(null);
            setError("Error al verificar la sesión. Por favor, inicia sesión nuevamente.");
        }
        setLoading(false);
    };

    useEffect(() => {
        console.log("Iniciando verificación de token...");
        verifyToken();
    }, []);

    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        } else {
            localStorage.removeItem("token");
        }
    }, [token]);

    const getAuthHeaders = () => {
        return {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        };
    };

    const login = async (email, password) => {
        try {
            console.log("Intentando login...");
            const res = await fetch("http://localhost:8000/api/users/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            console.log("Respuesta del login:", data);

            if (!res.ok) throw new Error(data.message || "Error en login");

            setUser(data.user);
            setToken(data.token);
            setError(null);

            return { success: true };
        } catch (error) {
            console.error("Error en login:", error);
            setError(error.message);
            return { success: false, message: error.message };
        }
    };

    const register = async (email, password, displayName) => {
        try {
            console.log("Intentando registro...");
            const res = await fetch("http://localhost:8000/api/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, displayName, photo_URL: "" }),
            });
            const data = await res.json();
            console.log("Respuesta del registro:", data);

            if (!res.ok) throw new Error(data.message || "Error en registro");

            return { success: true };
        } catch (error) {
            console.error("Error en registro:", error);
            setError(error.message);
            return { success: false, message: error.message };
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        setError(null);
        localStorage.removeItem("token");
    };

    if (loading) {
        return <div>Cargando...</div>; // O tu componente de loading
    }

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, getAuthHeaders, error }}>
            {children}
        </AuthContext.Provider>
    );
}

// Hook para usar el contexto con más facilidad
export const useAuth = () => useContext(AuthContext);
