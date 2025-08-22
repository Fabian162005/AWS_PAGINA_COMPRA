// src/pages/Register.jsx

import React, { useState } from "react";

import { FaGoogle, FaGithub, FaFacebookF } from "react-icons/fa";

import "bootstrap/dist/css/bootstrap.min.css";



export default function RegisterPage() {

 const [name, setName] = useState("");

 const [email, setEmail] = useState("");

 const [password, setPassword] = useState("");

 // 👇 Por defecto USUARIO en MAYÚSCULAS

 const [rol, setRol] = useState("USUARIO");



 const handleRegister = async (e) => {

  e.preventDefault();

  try {

   const res = await fetch("http://localhost:8000/api/users/register", {

    method: "POST",

    headers: { "Content-Type": "application/json" },

    body: JSON.stringify({ name, email, password, rol }), // ya va "USUARIO" o "ADMIN"

   });



   const data = await res.json();



   if (res.ok) {

    alert("✅ Registro exitoso. Ahora puedes iniciar sesión");

    window.location.href = "/login";

   } else {

    alert("❌ " + (data.message || "Error al registrar"));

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

      <p className="text-muted mt-2">¡Crea tu cuenta gratis!</p>

      <h2 className="fw-bold mt-2 mb-">Registro</h2>



      <form onSubmit={handleRegister}>

       <div className="mb-3">

        <label className="form-label">Nombre completo</label>

        <input

         type="text"

         placeholder="Juan Pérez"

         value={name}

         onChange={(e) => setName(e.target.value)}

         className="form-control bg-light"

         required

        />

       </div>



       <div className="mb-3">

        <label className="form-label">Correo electrónico</label>

        <input

         type="email"

         placeholder="correo@ejemplo.com"

         value={email}

         onChange={(e) => setEmail(e.target.value)}

         className="form-control bg-light"

         required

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

          required

         />

        </div>

       </div>



       <div className="mb-3">

        <label className="form-label">Rol</label>

        <select

         className="form-select bg-light"

         value={rol}

         onChange={(e) => setRol(e.target.value)}

        >

         <option value="USUARIO">USUARIO</option>

         <option value="ADMIN">ADMIN</option>

        </select>

       </div>



       <div className="d-grid">

        <button type="submit" className="btn btn-pink text-white fw-semibold">

         REGISTRAR →

        </button>

       </div>

      </form>





      <p className="text-center mt-4 text-muted">

       ¿Ya tienes una cuenta?{" "}

       <a href="/login" className="text-pink fw-bold text-decoration-none">

        Inicia sesión

       </a>

      </p>

     </div>

    </div>



    <div className="d-none d-md-flex flex-fill p-0">

     <img

      src="/img/login-illustration.png"

      alt="Ilustración de registro"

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