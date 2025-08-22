import React, { useState, useEffect, useRef, useContext} from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { FaRobot, FaHistory, FaTrash } from "react-icons/fa";
import Fuse from "fuse.js";
import useProducts from "../../services/useProducts";


const Chatbot = () => {
  const COLOR_PRIMARY = "#2563eb";
  const [isAnimated, setIsAnimated] = useState(false);
  const [showRobot, setShowRobot] = useState(true);
  const { user } = useAuth();
  const { addItem } = useCart();
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState("menu");
  const [categories, setCategories] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [showBubble, setShowBubble] = useState(false);
  const isCreatingRef = useRef(false);
  const [titleUpdated, setTitleUpdated] = useState(false);
  const [products, setProducts] = useState([]);
  const [bubbleShownOnce, setBubbleShownOnce] = useState(false);

  // Estados para el historial de chats
  const [currentChatId, setCurrentChatId] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const allProducts = useProducts();  // Aquí tienes el array completo

useEffect(() => {
  let motoTimer, bubbleTimer, hideTimer;

  if (!isOpen && showRobot) {
    // 1. Activa la animación de la moto (5s)
    setIsAnimated(true);

    // 2. Cuando termina la animación (5s), muestra la burbuja
    motoTimer = setTimeout(() => {
      setShowBubble(true);

      // 3. Oculta la burbuja y el robot luego de 5s más
      hideTimer = setTimeout(() => {
        setShowBubble(false);
        setShowRobot(false);
        setIsAnimated(false);
      }, 5000);
    }, 5000); // 5s = duración de la animación de la moto
  }

  return () => {
    clearTimeout(motoTimer);
    clearTimeout(bubbleTimer);
    clearTimeout(hideTimer);
  };
}, [showRobot, isOpen]);



  const messagesEndRef = useRef(null);
  const COLLECTIONS = ["tecnologia", "food", "mascotas", "farmacia"];
  const COLLECTIONS_LABELS = {
    tecnologia: "Tecnología",
    food: "Comida",
    mascotas: "Mascotas",
    farmacia: "Farmacia",
  };

  // Mensaje inicial del bot
  const INITIAL_BOT_MESSAGE = {
    from: "bot",
    text: "¡Hola! Soy ROBOTQUICK, este es nuestro chat, te puedo a ayudar a realizar tu pedido de manera mas rapida y eficiente ¿Qué categoría te interesa? Puedes escribir o seleccionar una.",
    timestamp: new Date()
  };

  async function getBestCategoryFromGPT(userText) {
    const res = await fetch("http://localhost:4000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userText }),
    });
    const data = await res.json();
    return data.category;
  }

  // Función para crear un nuevo chat
const createNewChat = async () => {
  if (!user) return null;
  console.log("createNewChat llamada para usuario:", user.id);
  try {
    const res = await fetch("http://localhost:8000/api/chats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        userEmail: user.email,
        displayName: user.displayName || "Usuario",
        photoURL: user.photoURL || ""
      }),
    });
    const data = await res.json();
    console.log("Nuevo chat creado con ID:", data.chatId);

    setCurrentChatId(data.chatId);

    
    // Cargar mensajes reales
    await loadChat(data.chatId);

    return data.chatId;
  } catch (err) {
    console.error("Error creando chat:", err);
    return null;
  }
};




// Función para cargar historial, sin async y devuelve unsubscribe directamente
const loadChatHistory = async () => {
  if (!user) return;

  try {
    const res = await fetch(`http://localhost:8000/api/chats?userId=${user.id}`);
    const chats = await res.json();
    setChatHistory(chats);
  } catch (err) {
    console.error("Error al cargar historial:", err);
  }
};



  // Función para cargar un chat específico
const loadChat = async (chatId) => {
  setIsLoadingChat(true);
  try {
    const res = await fetch(`http://localhost:8000/api/chats/${chatId}`);
    const msgs = await res.json();

    setMessages(
      msgs.map(m => ({
        from: m.sender,
        text: m.text,
        timestamp: new Date(m.timestamp)
      }))
    );
    setCurrentChatId(chatId);
  } catch (err) {
    console.error("Error al cargar mensajes:", err);
  } finally {
    setIsLoadingChat(false);
  }
};


// Función para enviar mensajes al backend
const addMessageToChat = async (sender, text) => {
  if (!currentChatId) return;

  try {
    await fetch(`http://localhost:8000/api/chats/${currentChatId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender, text })
    });
  } catch (err) {
    console.error("Error guardando mensaje:", err);
  }
};




  // Función para eliminar un chat
const deleteChat = async (chatId) => {
  try {
    await fetch(`http://localhost:8000/api/chats/${chatId}`, {
      method: "DELETE"
    });
    if (currentChatId === chatId) {
      await createNewChat();
    }
    await loadChatHistory();
  } catch (err) {
    console.error("Error al eliminar chat:", err);
  }
};

  // Cargar datos de productos
useEffect(() => {
  const fetchData = async () => {
    const data = {};

    for (const colName of COLLECTIONS) {
      const apiMap = {
        tecnologia: 'tecnologia',
        food: 'comida',
        mascotas: 'mascota',
        farmacia: 'farmacia',
      };

      const apiRoute = apiMap[colName];
      const response = await fetch(`http://localhost:8000/api/${apiRoute}`);

      if (!response.ok) {
        console.error(`Error al cargar ${colName}`);
        continue;
      }

      const products = await response.json();

      for (const item of products) {
        const subcat = item.categoria || "Sin subcategoría";
        if (!data[colName]) data[colName] = {};
        if (!data[colName][subcat]) data[colName][subcat] = [];

        data[colName][subcat].push({
          id: item.id,
          nombre: item.nombre,
          descripcion: item.descripcion,
          precio: item.precio,
          stock: item.stock,
          imgUrl: item.imgUrl,
        });
      }
    }

    setCategories(data);

    // ✅ Aplanar todos los productos en un solo array
    const allProducts = [];
    for (const cat of Object.values(data)) {
      for (const subcat of Object.values(cat)) {
        allProducts.push(...subcat);
      }
    }

    setProducts(allProducts); // <- este es el estado global que usas en buscarProductos()
  };

  fetchData();
}, []);



useEffect(() => {
  setTitleUpdated(false); // ⚠️ Importante: resetear cuando cambia de chat
}, [currentChatId]);

// useEffect corregido para cargar historial y crear nuevo chat

useEffect(() => {
  if (!user) return;

  const start = async () => {
    if (isCreatingRef.current) return; // ya creando, salir

    isCreatingRef.current = true;

    try {
      const res = await fetch(`http://localhost:8000/api/chats?userId=${user.id}`);
      const chats = await res.json();

      setChatHistory(chats);

      if (chats.length === 0) {
        await createNewChat();
      } else {
        setCurrentChatId(chats[0].id);
        await loadChat(chats[0].id);
      }
    } catch (error) {
      console.error(error);
    } finally {
      isCreatingRef.current = false;
    }
  };

  start();

  return () => {
    isCreatingRef.current = false;
  };
}, [user]);

  // Scroll automático
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Actualizar chat cuando cambien los mensajes
// useEffect(() => {
//   if (messages.length > 1 && user && currentChatId) {

//     // Enviar último mensaje del usuario a backend
//     const lastUserMessage = messages[messages.length - 1];
//     if (lastUserMessage.role === "user") {
//       addMessageToChat(lastUserMessage.role, lastUserMessage.content);
//     }

//     const userMessage = messages.find((msg) => msg.role === "user");

//     if (
//       userMessage &&
//       chatHistory.length > 0 &&
//       currentChatId
//     ) {
//       const currentChat = chatHistory.find((chat) => chat.id === currentChatId);

//       if (currentChat && currentChat.title === "Nueva conversación") {
//         const chatRef = doc(db, "chats", currentChatId);
//         updateDoc(chatRef, {
//           title: userMessage.content.slice(0, 50),
//           updatedAt: serverTimestamp(),
//         }).then(() => {
//           console.log("Título actualizado a:", userMessage.content.slice(0, 50));
//         }).catch((err) => {
//           console.error("Error actualizando título:", err);
//         });
//       }
//     }
//   }
// }, [messages, currentChatId, user, chatHistory]);

const updateChatTitle = async (chatId, title) => {
  try {
    const res = await fetch(`http://localhost:8000/api/chats/${chatId}/title`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });

    if (!res.ok) throw new Error('Error actualizando título');
    console.log('Título actualizado:', title);
  } catch (error) {
    console.error(error);
  }
};



  // Sugerencias
  useEffect(() => {
    if (step === "menu") {
      const keys = Object.keys(categories);
      const fuse = new Fuse(keys, { includeScore: true, threshold: 0.4 });
      const results = fuse.search(input);
      const matches = results.map((r) => r.item).slice(0, 5);
      setSuggestions(matches);
    } else if (step === "subcategoria" && selectedCategory) {
      const subcats = Object.keys(categories[selectedCategory]);
      const fuse = new Fuse(subcats, { includeScore: true, threshold: 0.4 });
      const results = fuse.search(input);
      const matches = results.map((r) => r.item).slice(0, 5);
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  }, [input, step, selectedCategory]);

  const sendMessage = (from, text) => {
    const newMessage = {
      from,
      text,
      timestamp: new Date()
    };
    setMessages((msgs) => [...msgs, newMessage]);
  };

  const getAllProducts = () => {
    const products = [];
    for (const category in categories) {
      for (const subcat in categories[category]) {
        for (const product of categories[category][subcat]) {
          products.push({
            name: product.nombre,
            category,
            subcat,
            productData: product
          });
        }
      }
    }
    return products;
  };

  // Función mejorada para búsqueda inteligente
  const performIntelligentSearch = (searchText) => {
    const allProducts = getAllProducts();
    const categoryKeys = Object.keys(categories);
    const subcategoryKeys = categoryKeys.flatMap(cat =>
      Object.keys(categories[cat] || {})
    );

    // 1. BÚSQUEDA EXACTA EN PRODUCTOS (prioridad máxima)
    const exactProductMatches = allProducts.filter(product => 
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    // 2. BÚSQUEDA EXACTA EN SUBCATEGORÍAS
    const exactSubcategoryMatches = subcategoryKeys.filter(subcat =>
      subcat.toLowerCase().includes(searchText.toLowerCase())
    );

    // 3. BÚSQUEDA EXACTA EN CATEGORÍAS
    const exactCategoryMatches = categoryKeys.filter(cat =>
      (COLLECTIONS_LABELS[cat] || cat).toLowerCase().includes(searchText.toLowerCase())
    );

    // 4. Si no hay coincidencias exactas, buscar aproximadas con Fuse.js
    let fuzzyProductMatches = [];
    let fuzzySubcategoryMatches = [];
    let fuzzyCategoryMatches = [];

    if (exactProductMatches.length === 0 && exactSubcategoryMatches.length === 0 && exactCategoryMatches.length === 0) {
      // Búsqueda aproximada en productos
      const productFuse = new Fuse(allProducts, {
        keys: ['name'],
        includeScore: true,
        threshold: 0.4,
        ignoreLocation: true,
        minMatchCharLength: 2,
      });
      fuzzyProductMatches = productFuse.search(searchText).slice(0, 5);

      // Búsqueda aproximada en subcategorías
      const subcatFuse = new Fuse(subcategoryKeys, {
        includeScore: true,
        threshold: 0.4,
        ignoreLocation: true,
        minMatchCharLength: 2,
      });
      fuzzySubcategoryMatches = subcatFuse.search(searchText).slice(0, 3);

      // Búsqueda aproximada en categorías
      const catFuse = new Fuse(categoryKeys, {
        includeScore: true,
        threshold: 0.4,
        ignoreLocation: true,
        minMatchCharLength: 2,
      });
      fuzzyCategoryMatches = catFuse.search(searchText).slice(0, 3);
    }

    return {
      exactProducts: exactProductMatches,
      exactSubcategories: exactSubcategoryMatches,
      exactCategories: exactCategoryMatches,
      fuzzyProducts: fuzzyProductMatches,
      fuzzySubcategories: fuzzySubcategoryMatches,
      fuzzyCategories: fuzzyCategoryMatches
    };
  };

  // Función auxiliar para mostrar productos encontrados
 
 function showProductResults(results) {
  const maxResults = 10;
  const shown = results.slice(0, maxResults);

  let text = `🔍 Encontré ${results.length} coincidencia${results.length > 1 ? 's' : ''}:\n\n`;

  shown.forEach((item, index) => {
    const p = item; // Si estás usando result.item, cambia a const p = item.item;

    text += `${index + 1}. **${p.nombre || "Producto sin nombre"}**\n`;
    text += `💰 S/ ${p.precio || "0"} | 📦 Stock: ${p.stock || 0}\n`;
    text += `📂 Categoría: ${p.categoria || "No especificada"}\n\n`;
  });

  if (results.length > maxResults) {
    text += `... y ${results.length - maxResults} resultados más.`;
  }

  return text;
}

  const handleUserInput = async (text) => {
  const newUserMsg = { from: "user", text, timestamp: new Date() };
  setMessages(prev => [...prev, newUserMsg]);

  try {
    const res = await fetch(`http://localhost:8000/api/chats/${currentChatId}/user-messages-count`);
    const data = await res.json();

    if (data.count === 0) {
      const newTitle = text.slice(0, 50);
      await fetch(`http://localhost:8000/api/chats/${currentChatId}/title`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle }),
      });
      setChatHistory(prev =>
        prev.map(chat => (chat.id === currentChatId ? { ...chat, title: newTitle } : chat))
      );
    }
  } catch (err) {
    console.error("Error consultando o actualizando título:", err);
  }

  await addMessageToChat("user", text);

  const processingMsg = {
    from: "bot",
    text: "Procesando tu solicitud...",
    timestamp: new Date(),
  };
  setMessages(prev => [...prev, processingMsg]);
  await addMessageToChat("bot", processingMsg.text);

  // Buscar productos solo si products ya están cargados
 const results = products.length > 0 ? buscarProductos(text, products) : [];
const maxToShow = 10;
const filteredMessages = prev => prev.filter(msg => msg !== processingMsg);

if (results.length === 0) {
  const finalBotMsg = {
    from: "bot",
    text: `😕 No encontré resultados para la búsqueda relacionada con "${text}".`,
    timestamp: new Date(),
  };

  setMessages(prev => [...filteredMessages(prev), finalBotMsg]);
  setSearchResults([]);
  setStep("menu");

  await addMessageToChat("bot", finalBotMsg.text);
} else {
  let messageText = "";

  if (results.length === 1) {
    messageText = `🔍 Encontré 1 producto relacionado con la búsqueda "${text}":`;
  } else if (results.length > maxToShow) {
    messageText = `🔎 Se encontraron ${results.length} productos relacionados con "${text}". Mostrando los 10 más relevantes:`;
  } else {
    messageText = `🔎 Estos son los ${results.length} productos más cercanos a la búsqueda relacionada con "${text}":`;
  }

  const resultBotMsg = {
    from: "bot",
    text: messageText,
    timestamp: new Date(),
  };

  setMessages(prev => [...filteredMessages(prev), resultBotMsg]);
  setSearchResults(results.slice(0, maxToShow));
  setStep("search_results");

  await addMessageToChat("bot", resultBotMsg.text);
}

window.__updateCount = (window.__updateCount || 0) + 1;
console.log("handleUserInput ejecutado", window.__updateCount);
  };


  const handleSuggestionClick = (s) => {
    setSuggestions([]);
    if (step === "menu") {
      handleCategorySelect(s);
    } else if (step === "subcategoria") {
      handleSubcategorySelect(s);
    }
  };

const buscarProductos = (text, productos) => {
  const fuse = new Fuse(productos, {
    keys: ['nombre', 'descripcion'],
    threshold: 0.4,
  });
  return fuse.search(text).map(result => result.item);
};



  const handleCategorySelect = (catKey) => {
    setSelectedCategory(catKey);
    setStep("subcategoria");
    sendMessage("bot", `Has seleccionado la categoría **${COLLECTIONS_LABELS[catKey] || catKey}**. Aquí están las subcategorías disponibles:`);
  };

  const handleSubcategorySelect = (subKey) => {
    setSelectedSubcategory(subKey);
    setStep("productos");
    sendMessage("bot", `Subcategoría: ${subKey}. Aquí están los productos:`);
  };

  const addToCart = (p) => {
    addItem(p, 1);
    sendMessage("bot", `✅ "${p.nombre}" añadido al carrito.`);
  };

const handleNewChat = async () => {
  const newChatId = await createNewChat();
  if (!newChatId) return;

  const newChat = {
    id: newChatId,
    user_id: user.id,
    user_email: user.email,
    display_name: user.displayName || "Usuario",
    photo_url: user.photoURL || "",
    title: "Nueva conversación",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Actualiza el historial agregando el nuevo chat al inicio
  setChatHistory(prevChats => [newChat, ...prevChats]);

  // Selecciona el nuevo chat como activo
  setCurrentChatId(newChatId);

  // **Limpia las sugerencias o resultados previos aquí**
  setSearchResults([]);

  // Abre el historial para que el usuario lo vea (si está cerrado)
  if (!showHistory) setShowHistory(true);

  // Carga los mensajes del nuevo chat para mostrar en la UI
  await loadChat(newChatId);
};



const renderChatHistory = () => (
  <div className="absolute bottom-full right-0 mb-2 w-80 max-h-[22rem] bg-white shadow-lg rounded-lg border flex flex-col overflow-hidden">
    {/* Encabezado */}
    <div className="p-3 bg-gray-100 border-b font-semibold text-sm flex justify-between items-center">
      <span>📝 Historial de Chats</span>
      <button
        onClick={() => setShowHistory(false)}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>

    {/* Lista de chats con scroll */}
    <div className="flex-1 overflow-y-auto">
      {chatHistory.length === 0 ? (
        <div className="p-4 text-center text-gray-500 text-sm">
          No hay conversaciones previas
        </div>
      ) : (
        chatHistory.map((chat) => (
          <div
            key={chat.id}
            className={`p-3 border-b hover:bg-gray-50 cursor-pointer text-sm ${
              currentChatId === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
            }`}
            onClick={() => {
              loadChat(chat.id);
              setShowHistory(false);
            }}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="font-medium text-gray-800 truncate">
                  {chat.title || "Conversación sin título"}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {chat.updated_at
                    ? new Date(chat.updated_at).toLocaleString("es-PE", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })
                    : "Fecha no disponible"}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Detiene el click del contenedor
                  deleteChat(chat.id); // Asegúrate de actualizar estado tras eliminar
                }}
                className="text-red-400 hover:text-red-600 ml-2"
              >
                <FaTrash size={12} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>

    {/* Botón nueva conversación fuera del scroll */}
    <div className="p-2 border-t bg-gray-50">
      <button
        onClick={() => {
          // Si ya hay un chat en curso, no lo reemplaza
          handleNewChat();
        }}
        className="w-full px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition"
      >
        ➕ Nueva Conversación
      </button>
    </div>
  </div>
);


  const renderCategoryButtons = () => (
    <div className="flex flex-wrap gap-2 justify-center mt-2">
      {Object.keys(categories).map(cat => (
        <button
          key={cat}
          onClick={() => handleCategorySelect(cat)}
          className="px-3 py-1 text-sm rounded-full text-white font-semibold transition-colors hover:bg-blue-900"
          style={{ backgroundColor: COLOR_PRIMARY }}
        >
          {COLLECTIONS_LABELS[cat] || cat}
        </button>
      ))}
    </div>
  );

  const renderSubcategoryButtons = () => {
    if (!selectedCategory) return null;
    return (
      <div className="flex flex-wrap gap-2 justify-center mt-2">
        <button
          onClick={() => {
            setStep("menu");
            setSelectedCategory(null);
            setSuggestions([]);
          }}
          className="px-3 py-1 text-sm rounded-full text-blue-600 font-semibold border border-blue-600 hover:bg-blue-100 transition"
        >
          🔙 Volver a categorías
        </button>
        {Object.keys(categories[selectedCategory]).map(sub => (
          <button
            key={sub}
            onClick={() => handleSubcategorySelect(sub)}
            className="px-3 py-1 text-sm rounded-full text-white font-semibold transition-colors hover:bg-blue-900"
            style={{ backgroundColor: COLOR_PRIMARY }}
          >
            {sub}
          </button>
        ))}
      </div>
    );
  };

  const renderProductCards = () => {
    if (!selectedCategory || !selectedSubcategory) return null;
    const productos = categories[selectedCategory][selectedSubcategory] || [];
    return (
      <div className="max-h-64 overflow-y-auto grid grid-cols-1 gap-2 px-1 mt-2">
        {productos.map(p => (
          <div key={p.id} className="flex items-center gap-2 border rounded-md p-2 bg-white shadow-sm text-sm">
            <img src={p.imgUrl} alt={p.nombre} className="w-12 h-12 rounded object-cover border" />
            <div className="flex-1">
              <p className="font-semibold">{p.nombre}</p>
              <p className="text-xs text-gray-600">S/ {p.precio} | Stock: {p.stock}</p>
              <button
                onClick={() => addToCart(p)}
                className="text-xs text-blue-600 hover:underline mt-1"
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        ))}
        <button
          onClick={() => {
            setStep("subcategoria");
            setSelectedSubcategory(null);
            setSuggestions([]);
          }}
          className="px-3 py-1 text-sm rounded-full text-blue-600 font-semibold border border-blue-600 hover:bg-blue-100 transition"
        >
          🔙 Volver a subcategorías
        </button>
      </div>
    );
  };

  // Función para renderizar resultados de búsqueda
  const renderSearchResults = () => {
    if (!searchResults.length) return null;
    
    return (
      <div className="max-h-64 overflow-y-auto grid grid-cols-1 gap-2 px-1 mt-2">
        {searchResults.map((productObj, index) => {
          const p = productObj.productData || productObj;
          return (
            <div key={p.id || index} className="flex items-center gap-2 border rounded-md p-2 bg-white shadow-sm text-sm">
              <img src={p.imgUrl} alt={p.nombre} className="w-12 h-12 rounded object-cover border" />
              <div className="flex-1">
                <p className="font-semibold">{p.nombre}</p>
                <p className="text-xs text-gray-600">S/ {p.precio} | Stock: {p.stock}</p>
                <p className="text-xs text-blue-600">{COLLECTIONS_LABELS[productObj.category] || productObj.category}</p>
                <button
                  onClick={() => addToCart(p)}
                  className="text-xs text-blue-600 hover:underline mt-1"
                >
                  Añadir al carrito
                </button>
              </div>
            </div>
          );
        })}
        <button
          onClick={() => {
            setStep("menu");
            setSearchResults([]);
            setSuggestions([]);
            setSelectedCategory(null);
            setSelectedSubcategory(null);
          }}
          className="px-3 py-1 text-sm rounded-full text-blue-600 font-semibold border border-blue-600 hover:bg-blue-100 transition"
        >
          🔙 Volver al menú principal
        </button>
      </div>
    );
  };

  const renderSuggestions = () => {
    return suggestions.length ? (
      <div className="mt-2">
        {suggestions.map((s, i) => (
          <button
            key={i}
            onClick={() => handleSuggestionClick(s)}
            className="block w-full text-left px-3 py-1 text-sm hover:bg-gray-100"
          >
            👉 {s}
          </button>
        ))}
      </div>
    ) : null;
  };

  // Si el usuario no está autenticado, mostrar mensaje
  if (!user && !loading) {
    return (
      <>
        {/* BOTÓN FLOTA DEL CHAT */}
        <button
          onClick={() => {
            setIsOpen(o => !o);
          }}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 shadow-lg animate-bounce"
        >
          <FaRobot className="text-white text-2xl" />
        </button>

        {/* ROBOT ANIMADO FLOTANTE SOLO CUANDO EL CHATBOT NO ESTÁ ABIERTO */}
{!isOpen && showRobot && (
  <img
    src="/img/chatrobot5.webp"
    alt="Asistente chatbot"
    className={`fixed bottom-4 left-0 z-50 w-48 pointer-events-none ${isAnimated ? "animate-ride-stop" : ""}`}
  />
)}
        {/* BURBUJA DE BIENVENIDA */}
        {showBubble && !isOpen && (
          <div
            className="fixed bottom-[222px] right-[40px] z-50 bg-white text-gray-800 text-sm px-4 py-2 rounded-xl shadow-md animate-fadeIn transition-opacity duration-1000 w-64 text-center border border-black"
          >
            Bienvenido a la Página de <strong>QuickDelivery</strong>:<br />
            <span className="text-blue-600 font-semibold">
              Si presionas aquí, mi compañero; <strong>"ROBOTQUICK"</strong> te ayudará con tu pedido.
            </span>
            <div className="text-2xl mt-1 animate-wiggle">👉</div>

            <div className="absolute bottom-[-12px] left-1/2 -translate-x-1/2 w-0 h-0 
              border-l-8 border-r-8 border-t-[10px] 
              border-l-transparent border-r-transparent 
              border-t-white 
              after:content-[''] after:absolute after:-top-[1px] after:left-[-8px] 
              after:border-l-8 after:border-r-8 after:border-t-[10px] 
              after:border-l-transparent after:border-r-transparent 
              after:border-t-black"
            />
          </div>
        )}

        {isOpen && (
          <div className="fixed bottom-24 right-6 w-80 max-h-[90vh] bg-white shadow-2xl rounded-xl flex flex-col z-40 border border-blue-200">
            <div
              className="p-3 font-bold text-white text-center rounded-t-xl"
              style={{ backgroundColor: COLOR_PRIMARY }}
            >
              🤖 "CHAT CON ROBOTQUICK"
            </div>
            <div className="flex-1 p-6 text-center">
              <FaRobot className="text-6xl text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                ¡Inicia sesión para chatear!
              </h3>
              <p className="text-sm text-gray-600">
                Para usar el chatbot y guardar tus conversaciones, necesitas iniciar sesión en tu cuenta.
              </p>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
  <>
    {/* BOTÓN FLOTA DEL CHAT */}
    <div className="fixed bottom-2 right-2 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="relative">
          {showHistory && renderChatHistory()}
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="absolute w-12 h-12 rounded-full flex items-center justify-center 
            bg-gray-600 hover:bg-gray-700 shadow-lg transition-colors 
            -translate-x-29 translate-y-2"
            style={{ left: '-115px' }}
            title="Ver historial"
          >
            <FaHistory className="text-white text-lg" />
          </button>
        </div>
      )}
<button
  onClick={() => {
    setIsOpen(o => !o);

    if (!isOpen) {
      // Abriendo el chat: oculta todo
      setShowBubble(false);
      setShowRobot(false);
      setIsAnimated(false);
    } else {
      // Cerrando el chat: solo muestra el robot, el resto lo maneja el useEffect
      setShowRobot(true);
    }

    setShowHistory(false);
  }}
  className="w-16 h-16 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 shadow-lg animate-bounce"
>
  <FaRobot className="text-white text-2xl" />
</button>
    </div>

    {/* ROBOT ANIMADO FLOTANTE SOLO CUANDO EL CHATBOT NO ESTÁ ABIERTO */}
{!isOpen && showRobot && (
  <img
    src="/img/chatrobot5.webp"
    alt="Asistente chatbot"
    className={`fixed bottom-4 left-0 z-50 w-48 pointer-events-none ${isAnimated ? "animate-ride-stop" : ""}`}
  />
)}




    {/* BURBUJA DE BIENVENIDA */}
{showBubble && !isOpen && (
  <div className="fixed bottom-[222px] right-[40px] z-50 bg-white text-gray-800 text-sm px-4 py-2 rounded-xl shadow-md animate-fadeIn transition-opacity duration-1000 w-64 text-center border border-black">
    Bienvenido a la Página de <strong>QuickDelivery</strong>:<br />
    <span className="text-blue-600 font-semibold">
      Si presionas aquí, mi compañero; <strong>"ROBOTQUICK"</strong> te ayudará con tu pedido.
    </span>
    <div className="text-2xl mt-1 animate-wiggle">👉</div>

    <div className="absolute bottom-[-12px] left-1/2 -translate-x-1/2 w-0 h-0 
      border-l-8 border-r-8 border-t-[10px] 
      border-l-transparent border-r-transparent 
      border-t-white 
      after:content-[''] after:absolute after:-top-[1px] after:left-[-8px] 
      after:border-l-8 after:border-r-8 after:border-t-[10px] 
      after:border-l-transparent after:border-r-transparent 
      after:border-t-black"
    />
  </div>
)}


    {/* ANIMACIÓN CUSTOM PURA CON TAILWIND */}
    <style>
      {`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(7deg); }
          50% { transform: rotate(5deg); }
          75% { transform: rotate(8deg); }
        }
        .animate-[wave_2s_ease-in-out_infinite] {
          animation: wave 2s ease-in-out infinite;
        }
      `}
    </style>

    {isOpen && (
  <div className="fixed bottom-24 right-6 w-80 max-h-[60vh] bg-white shadow-2xl rounded-xl flex flex-col z-40 border border-blue-200">
    <div
      className="p-3 font-bold text-white text-center rounded-t-xl flex justify-between items-center"
      style={{ backgroundColor: COLOR_PRIMARY }}
    >
      <span>🤖 "CHAT CON ROBOTQUICK"</span>
      {user && (
        <div className="flex items-center gap-2">
          {user.photoURL && (
            <img 
              src={user.photoURL} 
              alt="Avatar" 
              className="w-6 h-6 rounded-full border border-white"
            />
          )}
          <span className="text-xs">
            {user.displayName || "Usuario"}
          </span>
        </div>
      )}
    </div>
    
    {isLoadingChat ? (
      <div className="flex-1 p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">Cargando conversación...</p>
      </div>
    ) : (
      <>
        <div className="flex-1 p-3 overflow-y-auto bg-gray-50">
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex ${msg.from === "bot" ? "justify-start" : "justify-end"} mb-2`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-lg shadow-md text-sm whitespace-pre-line ${
                  msg.from === "bot"
                    ? "bg-blue-100 text-gray-800 rounded-bl-none"
                    : "bg-green-100 text-gray-900 rounded-br-none"
                }`}
              >
                {msg.text}
                {msg.timestamp && (
                  <div className="text-xs text-gray-400 mt-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          <div ref={messagesEndRef} />
          
          {step === "menu" && renderCategoryButtons()}
          {step === "subcategoria" && renderSubcategoryButtons()}
          {step === "productos" && renderProductCards()}
          {step === "search_results" && renderSearchResults()}
          {renderSuggestions()}
        </div>
        
        <form
          onSubmit={e => {
            e.preventDefault();
            if (!input.trim()) return;
            handleUserInput(input);
            setInput("");
          }}
          className="flex border-t border-gray-300 p-2"
        >
          <input
            type="text"
            placeholder="Escribe tu consulta..."
            className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="ml-2 bg-blue-600 text-white rounded px-3 py-1 hover:bg-blue-700 transition"
          >
            Enviar
          </button>
        </form>
      </>
    )}
  </div>
)}

</>
);
};

<style>
{`
  @keyframes wave {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(7deg); }
    50% { transform: rotate(5deg); }
    75% { transform: rotate(8deg); }
  }

  @keyframes ride-in {
    0% { transform: translateX(-200%); opacity: 0; }
    100% { transform: translateX(0); opacity: 1; }
  }

  .animate-wave {
    animation: wave 2s ease-in-out infinite;
  }

  .animate-ride-in {
    animation: ride-in 1s ease-out forwards;
  }
`}
</style>

export default Chatbot;