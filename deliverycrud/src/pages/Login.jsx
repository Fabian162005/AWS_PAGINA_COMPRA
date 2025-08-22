import React, { useState } from "react";
import { FaGoogle, FaGithub, FaFacebookF } from "react-icons/fa";


import "bootstrap/dist/css/bootstrap.min.css";



export default function LoginPage() {

 const [email, setEmail] = useState("");

 const [password, setPassword] = useState("");

 // 👇 Por defecto USUARIO en MAYÚSCULA

 const [rol, setRol] = useState("USUARIO");



 const handleLogin = async (e) => {

  e.preventDefault();

  try {

   const res = await fetch("http://localhost:8000/api/users/login", {

    method: "POST",

    headers: { "Content-Type": "application/json" },

    // Enviamos el rol para que el backend pueda rechazar si no coincide

    body: JSON.stringify({ email, password, rol }),

   });



   const data = await res.json();



   if (res.ok) {

    // Sin JWT: guardamos solo el usuario

    localStorage.setItem("user", JSON.stringify(data.user));



    alert("✅ Login exitoso, bienvenido " + data.user.name);



    if (data.user.rol.toUpperCase() === "ADMIN") {

     window.location.href = "/admin/dashboard";

    } else {

      window.location.href = "/";

    }

   } else {

    alert("❌ " + (data.message || "Error al iniciar sesión"));

   }

  } catch (err) {

   console.error("Error:", err);

   alert("Error en el servidor");

  }

 };



 return (

  <div

   className="d-flex align-items-center justify-content-center min-vh-100"

   style={{

    background:

     "linear-gradient(to right, rgba(11, 123, 175, 0.365), rgba(93, 75, 168, 0.345), rgba(197, 12, 158, 0.33))",

   }}

  >

   <div

    className="bg-white rounded-4 shadow-lg d-flex flex-column flex-md-row overflow-hidden"

    style={{ maxWidth: "1000px", width: "100%" }}

   >

    <div className="flex-fill d-flex align-items-center justify-content-center p-4">

     <div

      className="card shadow-sm p-4 w-100 border-0"

      style={{ maxWidth: "420px", borderRadius: "1rem" }}

     >

      <h1 className="fw-bold text-pink">Moon Fashion🌸</h1>

      <p className="text-muted mt-2">¡Bienvenido de nuevo!</p>

      <h2 className="fw-bold mt-4 mb-3 text-center">Iniciar Sesión</h2>



      

      <form onSubmit={handleLogin}>



        <div className="mb-3">

        <label className="form-label">Rol</label>

        <select

         className="form-select bg-light"

         value={rol}

         onChange={(e) => setRol(e.target.value)}

        >

         <option value="USUARIO">Usuario</option>

         <option value="ADMIN">Administrador</option>

        </select>

       </div>





       <div className="mb-3">

        <label className="form-label">Correo electrónico</label>

        <input

         type="email"

         placeholder="correo@ejemplo.com"

         value={email}

         onChange={(e) => setEmail(e.target.value)}

         className="form-control bg-light"

        />

       </div>



       <div className="mb-3">

        <label className="form-label">Contraseña</label>

        <div className="input-group">

         <input

          type="password"

          placeholder="********"

          value={password}

          onChange={(e) => setPassword(e.target.value)}

          className="form-control bg-light"

         />

        </div>

        <div className="text-end mt-1">

         <a href="#" className="small text-muted text-decoration-none">

          ¿Olvidaste tu contraseña?

         </a>

        </div>

       </div>



       <div className="d-grid">

        <button type="submit" className="btn btn-pink text-white fw-semibold">

         INGRESAR →

        </button>

       </div>

      </form>



      



      <p className="text-center mt-4 text-muted">

       ¿Aún no tienes una cuenta?{" "}

       <a href="/register" className="text-pink fw-bold text-decoration-none">

        Regístrate gratis

       </a>

      </p>

     </div>

    </div>



    <div className="d-none d-md-flex flex-fill p-0">

     <img

      src="/img/login-illustration.png"

      alt="Ilustración de inicio de sesión"

      className="img-fluid w-100 h-100"

      style={{ objectFit: "cover" }}

     />

    </div>

   </div>



   <style>

    {`

     .btn-pink { background-color: #ec4899; border: none; }

     .btn-pink:hover { background-color: #db2777; }

     .text-pink { color: #ec4899 !important; }

    `}

   </style>

  </div>

 );
}