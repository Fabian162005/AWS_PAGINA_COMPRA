import { useState } from "react";



export default function ManageProducts() {

 const [productos, setProductos] = useState([

  { product_id: 1, name: "Laptop HP Pavilion", description: "Laptop potente", price: 1200, stock: 15 },

  { product_id: 2, name: "iPhone 13", description: "Smartphone Apple", price: 800, stock: 8 },

  { product_id: 3, name: "Silla Ergonómica", description: "Silla cómoda", price: 250, stock: 0 },

  { product_id: 4, name: "Monitor Samsung 24'", description: "Monitor HD", price: 300, stock: 12 },

  { product_id: 5, name: "Teclado Mecánico", description: "Teclado para gaming", price: 120, stock: 22 },

 ]);



 const [searchTerm, setSearchTerm] = useState("");



 const filteredProductos = productos.filter(producto =>

  producto.name.toLowerCase().includes(searchTerm.toLowerCase())

 );



 const handleDelete = (id) => {

  if (window.confirm("¿Estás seguro de que deseas eliminar este producto?")) {

   setProductos(productos.filter(producto => producto.product_id !== id));

  }

 };



 return (

  <div className="min-h-screen p-6 bg-gray-50">

   <div className="mx-auto max-w-7xl">

    <div className="flex flex-col justify-between mb-8 md:flex-row md:items-center">

     <div>

      <h1 className="text-3xl font-bold text-gray-800">Gestión de Productos</h1>

      <p className="mt-2 text-gray-500">Administra y organiza tu inventario de productos</p>

     </div>

     <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-5 rounded-lg transition-colors flex items-center">

      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">

       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />

      </svg>

      Agregar Producto

     </button>

    </div>



    {/* Filtro búsqueda */}

    <div className="p-5 mb-6 bg-white shadow-sm rounded-xl">

     <label className="block mb-1 text-sm font-medium text-gray-700">Buscar producto</label>

     <div className="relative">

      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">

       <svg className="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">

        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />

       </svg>

      </div>

      <input

       type="text"

       placeholder="Buscar por nombre..."

       className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"

       value={searchTerm}

       onChange={(e) => setSearchTerm(e.target.value)}

      />

     </div>

    </div>



    {/* Tabla productos */}

    <div className="overflow-hidden bg-white shadow-sm rounded-xl">

     <div className="overflow-x-auto">

      <table className="min-w-full divide-y divide-gray-200">

       <thead className="bg-gray-50">

        <tr>

         <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">ID</th>

         <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Producto</th>

         <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Precio</th>

         <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Stock</th>

         <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase">Acciones</th>

        </tr>

       </thead>

       <tbody className="bg-white divide-y divide-gray-200">

        {filteredProductos.length > 0 ? (

         filteredProductos.map(producto => (

          <tr key={producto.product_id} className="transition-colors hover:bg-gray-50">

           <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{producto.product_id}</td>

           <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{producto.name}</td>

           <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">${producto.price.toFixed(2)}</td>

           <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{producto.stock}</td>

           <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">

            <button className="text-blue-600 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md mr-2 transition-colors">

             Editar

            </button>

            <button

             onClick={() => handleDelete(producto.product_id)}

             className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition-colors"

            >

             Eliminar

            </button>

           </td>

          </tr>

         ))

        ) : (

         <tr>

          <td colSpan="5" className="px-6 py-8 text-center text-gray-500">

           No se encontraron productos.

          </td>

         </tr>

        )}

       </tbody>

      </table>

     </div>

    </div>

   </div>

  </div>

 );

}



