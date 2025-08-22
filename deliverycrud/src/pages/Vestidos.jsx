import React, { useEffect, useState } from "react";

const Vestidos = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // 🚀 Llamar a la API al montar el componente
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleBuy = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-6">
        Página de Vestidos 👗
      </h1>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No hay productos disponibles.</p>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-blue-600 text-white text-left">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Nombre</th>
                <th className="py-3 px-4">Descripción</th>
                <th className="py-3 px-4">Precio</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.product_id} className="border-b hover:bg-gray-100">
                  <td className="py-2 px-4">{p.product_id}</td>
                  <td className="py-2 px-4">{p.name}</td>
                  <td className="py-2 px-4">{p.description}</td>
                  <td className="py-2 px-4">S/ {p.price}</td>
                  <td className="py-2 px-4">{p.stock}</td>
                  <td className="py-2 px-4">
                    <button
                      onClick={() => handleBuy(p)}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Comprar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Fake Compra */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h2 className="text-xl font-bold mb-4">Confirmar compra</h2>
            <p>
              ¿Deseas comprar <span className="font-semibold">{selectedProduct.name}</span> por{" "}
              <span className="text-green-600 font-bold">S/ {selectedProduct.price}</span>?
            </p>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="bg-gray-400 px-4 py-2 rounded text-white hover:bg-gray-500"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  alert(`✅ ¡Compra realizada de ${selectedProduct.name}!`);
                  closeModal();
                }}
                className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vestidos;
