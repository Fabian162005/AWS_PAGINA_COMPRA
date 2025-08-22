import { useState } from "react";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
  });

  const [loading, setLoading] = useState(false); // para mostrar cargando
  const [error, setError] = useState(null); // errores
  const [success, setSuccess] = useState(null); // éxito

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("http://localhost:8000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData), // envía datos al backend
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al agregar producto");
      }

      setSuccess("✅ Producto agregado correctamente");
      console.log("Producto agregado:", data);

      // limpiar formulario
      setFormData({
        name: "",
        description: "",
        price: "",
        stock: "",
      });
    } catch (err) {
      setError("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-12 bg-gray-100">
      <div className="w-full max-w-4xl p-10 bg-white border border-gray-200 shadow-xl rounded-2xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">
            Agregar Nuevo Producto
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Complete el formulario para registrar un nuevo producto.
          </p>
        </div>

        <form className="space-y-8" onSubmit={handleSubmit}>
          {/* Nombre */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Nombre del Producto *
            </label>
            <input
              type="text"
              name="name"
              required
              maxLength={100}
              placeholder="Ej. Monitor Samsung 24”"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 transition border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Descripción
            </label>
            <textarea
              name="description"
              rows={3}
              placeholder="Detalle las características del producto..."
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-3 transition border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>
          </div>

          {/* Precio y Stock */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Precio *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 text-gray-500">$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  name="price"
                  required
                  placeholder="0.00"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full py-3 pl-8 pr-4 transition border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Stock *
              </label>
              <input
                type="number"
                min="0"
                name="stock"
                required
                placeholder="Ej. 25"
                value={formData.stock}
                onChange={handleChange}
                className="w-full px-4 py-3 transition border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Mensajes */}
          {loading && <p className="text-blue-600">⏳ Guardando...</p>}
          {error && <p className="text-red-600">{error}</p>}
          {success && <p className="text-green-600">{success}</p>}

          {/* Botón */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 shadow-lg transition-all"
            >
              {loading ? "Guardando..." : "Guardar Producto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
