import React, { useState, useEffect, useContext } from "react";
import {
    AlertTriangle,
    LogOut,
    MapPin,
    Mail,
    Phone,
    User,
    Settings,
    ShoppingBag,
    Lock,
    Image as ImageIcon,
    CreditCard,
    ArrowLeft,
    Clock,
    Package,
    Navigation,
} from "react-feather";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

// Error Boundary Component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Error en el componente:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                    <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
                        <AlertTriangle size={48} className="mx-auto text-red-600 mb-4" />
                        <h2 className="text-xl font-bold text-gray-900 mb-2">¡Ups! Algo salió mal</h2>
                        <p className="text-gray-600 mb-4">
                            Ha ocurrido un error inesperado. Por favor, intenta recargar la página.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                            Recargar página
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
// Agregar estos estilos al inicio del archivo, después de los imports
const styles = `
    .custom-scrollbar::-webkit-scrollbar {
        width: 6px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 3px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 3px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: #555;
    }
`;

import { MapContainer, TileLayer, Marker, Polyline, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Iconos personalizados
const iconLima = new L.Icon({
  iconUrl: "/img/almacen_icono.png", // Usa tu propio icono o uno de https://cdn-icons-png.flaticon.com/512/684/684908.png
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});
const iconPiura = new L.Icon({
  iconUrl: "/img/casa_icono.png", // Usa tu propio icono
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});
const iconPackage = new L.Icon({
  iconUrl: "/img/delivery_moto_icono.png", // Usa tu propio icono de paquete
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

// Coordenadas actualizadas
const piuraCoords = [-5.1945, -80.6327]; // Piura ciudad (nuevo origen)
const catacaosCoords = [-5.2667, -80.6833]; // Catacaos distrito (nuevo destino)

// Simula la posición del paquete según el estado del pedido
function getPackagePosition(status) {
  if (status === "completed") return catacaosCoords;
  if (status === "in_progress") return [
    (piuraCoords[0] + catacaosCoords[0]) / 2,
    (piuraCoords[1] + catacaosCoords[1]) / 2,
  ];
  return piuraCoords;
}

function ZoomButtons() {
  const map = useMap();
  return (
    <div className="absolute bottom-2 right-2 z-[1000] flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="bg-blue-600 text-white px-3 py-1 rounded shadow hover:bg-blue-700"
        style={{ fontSize: 18 }}
        title="Acercar"
      >
        +
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="bg-blue-600 text-white px-3 py-1 rounded shadow hover:bg-blue-700"
        style={{ fontSize: 18 }}
        title="Alejar"
      >
        –
      </button>
    </div>
  );
}

function FitRouteButton({ from, to }) {
  const map = useMap();
  return (
    <button
      onClick={() => map.fitBounds([from, to], { padding: [50, 50] })}
      className="absolute top-2 left-2 z-[1000] bg-blue-600 text-white px-3 py-1 rounded shadow hover:bg-blue-700"
      style={{ fontSize: 13 }}
    >
      Ver ruta completa
    </button>
  );
}

function LocatePackageButton({ position }) {
  const map = useMap();
  return (
    <button
      onClick={() => map.setView(position, 7)}
      className="absolute top-2 right-2 z-[1000] bg-green-600 text-white px-3 py-1 rounded shadow hover:bg-green-700"
      style={{ fontSize: 13 }}
    >
      Ubicar mi pedido
    </button>
  );
}

export function PedidoMap({ status }) {
  const packagePos = getPackagePosition(status);

  return (
    <div style={{ position: "relative", width: "100%", height: 240 }}>
      <MapContainer
        center={[-5.22, -80.66]} // Centrado en Piura/Catacaos
        zoom={12}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%", borderRadius: 16, zIndex: 1 }}
        dragging={false}
        doubleClickZoom={false}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Ruta */}
        <Polyline positions={[piuraCoords, catacaosCoords]} color="red" weight={4} dashArray="8" />
        {/* Marcadores */}
        <Marker position={piuraCoords} icon={iconLima}>
          <Tooltip direction="top" offset={[0, -20]} permanent>Piura (Origen)</Tooltip>
        </Marker>
        <Marker position={catacaosCoords} icon={iconPiura}>
          <Tooltip direction="top" offset={[0, -20]} permanent>Catacaos (Destino)</Tooltip>
        </Marker>
        <Marker position={packagePos} icon={iconPackage}>
          <Tooltip direction="top" offset={[0, -20]} permanent>Paquete</Tooltip>
        </Marker>
        {/* Botones */}
        <FitRouteButton from={piuraCoords} to={catacaosCoords} />
        <LocatePackageButton position={packagePos} />
        <ZoomButtons />
      </MapContainer>
    </div>
  );
}

const Perfil = () => {
    const { user, logout, setUser } = useContext(AuthContext);
    const [isModalOpen, setModalOpen] = useState(false);
    const [selectedTab, setSelectedTab] = useState("perfil");
    const location = useLocation();
    const navigate = useNavigate();
    const token = user?.token || localStorage.getItem("token");

    // Estados para el perfil
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [email, setEmail] = useState("");
    const [dni, setDni] = useState("");
    const [profilePic, setProfilePic] = useState("/img/user.png");
    const [saveStatus, setSaveStatus] = useState(null);

    // Estados para pedidos
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [orderStatus, setOrderStatus] = useState({});

    // Agregar estos estados al inicio del componente
    const [smsEnabled, setSmsEnabled] = useState(false);
    const [pushEnabled, setPushEnabled] = useState(false);
    const [savedPaymentEnabled, setSavedPaymentEnabled] = useState(false);
    const [savedCards, setSavedCards] = useState([]);
    const [selectedCardType, setSelectedCardType] = useState('visa');
    const [cardName, setCardName] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');

    // Agregar esta función para cargar los datos del perfil
   const loadProfileData = async () => {
    if (!user?.id) {
        navigate('/login');
        return;
    }
    const token = user?.token || localStorage.getItem("token");
    try {
        setName(user.displayName || "");
        setEmail(user.email || "");

        // Cargar datos del perfil
        const response = await fetch(`http://localhost:8000/api/profiles/${user.id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const data = await response.json();
            setPhone(data.phone || "");
            setAddress(data.address || "");
            setDni(data.dni || "");
            if (data.profile_pic) {
                setProfilePic(data.profile_pic);
                if (typeof setUser === 'function') {
                    setUser(prevUser => ({
                        ...prevUser,
                        photoURL: data.profile_pic
                    }));
                }
            } else {
                setProfilePic("/img/user.png");
            }
        }

        // Cargar pedidos del usuario
        const ordersResponse = await fetch(`http://localhost:8000/api/orders?userId=${user.id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (ordersResponse.ok) {
            const ordersData = await ordersResponse.json();
            setOrders(ordersData);
        }
    } catch (error) {
        console.error("Error cargando datos:", error);
        setSaveStatus({ 
            type: 'error', 
            message: 'Error al cargar los datos. Por favor, recarga la página.' 
        });
    }
};

    // Función para cargar las tarjetas guardadas
    const loadSavedCards = async () => {
        try {
            const response = await fetch(`http://localhost:8000/api/cards/${user.id}`, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.ok) {
                const data = await response.json();
                setSavedCards(data);
            }
        } catch (error) {
            console.error('Error cargando tarjetas:', error);
        }
    };

    // Función para guardar una nueva tarjeta
    const handleSaveCard = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:8000/api/cards`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    user_id: user.id,
                    card_type: selectedCardType,
                    card_number: cardNumber.replace(/\s/g, ''),
                    card_name: cardName,
                    expiry_date: cardExpiry,
                    cvv: cardCvv
                }),
            });

            if (response.ok) {
                const data = await response.json();
                setSavedCards([...savedCards, data]);
                setCardName('');
                setCardNumber('');
                setCardExpiry('');
                setCardCvv('');
                setSaveStatus({ type: 'success', message: 'Tarjeta guardada correctamente' });
            } else {
                throw new Error('Error al guardar la tarjeta');
            }
        } catch (error) {
            setSaveStatus({ type: 'error', message: error.message });
        }
    };

    // Modificar el useEffect para usar loadProfileData
    useEffect(() => {
        if (user?.id) {
            loadProfileData();
            loadSavedCards();
        }
    }, [user]);

const updateData = async (field, value) => {
    try {
        if (field === 'name') {
            setName(value);

            // ACTUALIZA el displayName en la tabla users
            if (user?.id) {
                const res = await fetch(`http://localhost:8000/api/users/${user.id}/displayName`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ displayName: value }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Error al actualizar el nombre');
                // Actualiza el contexto de usuario si lo usas
                if (typeof setUser === 'function') {
                    setUser(prev => ({ ...prev, displayName: value }));
                }
            }
        } else if (field === 'phone') {
            const phoneValue = value.replace(/\D/g, "").slice(0, 9);
            setPhone(phoneValue);
            if (phoneValue.length > 0 && phoneValue.length !== 9) {
                setSaveStatus({ type: 'error', message: 'El teléfono debe tener 9 dígitos' });
                return;
            }
        } else if (field === 'address') {
            setAddress(value);
        } else if (field === 'dni') {
            const dniValue = value.replace(/[^0-9]/g, "").slice(0, 7);
            setDni(dniValue);
            if (dniValue.length > 0 && dniValue.length !== 7) {
                setSaveStatus({ type: 'error', message: 'El DNI debe tener 7 dígitos' });
                return;
            }
        } else if (field === 'profilePic') {
            setProfilePic(value);
        }

        setSaveStatus({ type: 'success', message: 'Cambios guardados localmente' });
        setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
        console.error('Error actualizando datos:', error);
        setSaveStatus({ type: 'error', message: error.message });
        setTimeout(() => setSaveStatus(null), 3000);
    }
};

    const compressImage = (base64String, maxWidth = 800) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = base64String;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = (maxWidth * height) / width;
                    width = maxWidth;
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Comprimir la imagen con calidad 0.7
                const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
                resolve(compressedBase64);
            };
            img.onerror = reject;
        });
    };

    const handleProfilePicChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validar el tamaño del archivo (máximo 2MB)
            if (file.size > 2 * 1024 * 1024) {
                setSaveStatus({ 
                    type: 'error', 
                    message: 'La imagen es demasiado grande. Máximo 2MB permitido.' 
                });
                return;
            }

            // Validar el tipo de archivo
            if (!file.type.startsWith('image/')) {
                setSaveStatus({ 
                    type: 'error', 
                    message: 'Solo se permiten archivos de imagen.' 
                });
                return;
            }

            try {
                const reader = new FileReader();
                reader.onload = async (ev) => {
                    try {
                        const base64Image = ev.target.result;
                        console.log('Imagen original:', base64Image.substring(0, 100) + '...');
                        
                        // Comprimir la imagen
                        const compressedImage = await compressImage(base64Image);
                        console.log('Imagen comprimida:', compressedImage.substring(0, 100) + '...');
                        console.log('Tamaño original:', base64Image.length, 'bytes');
                        console.log('Tamaño comprimido:', compressedImage.length, 'bytes');
                        
                        setProfilePic(compressedImage);
                    } catch (error) {
                        console.error('Error al procesar la imagen:', error);
                        setSaveStatus({ 
                            type: 'error', 
                            message: 'Error al procesar la imagen.' 
                        });
                    }
                };
                reader.onerror = () => {
                    setSaveStatus({ 
                        type: 'error', 
                        message: 'Error al leer el archivo.' 
                    });
                };
                reader.readAsDataURL(file);
            } catch (error) {
                console.error('Error al leer el archivo:', error);
                setSaveStatus({ 
                    type: 'error', 
                    message: 'Error al leer el archivo.' 
                });
            }
        }
    };

    const handleSaveChanges = async () => {
        try {
            setSaveStatus({ type: 'loading', message: 'Guardando cambios...' });
            
            // Validar campos antes de enviar
            if (phone && phone.length !== 9) {
                throw new Error('El teléfono debe tener 9 dígitos');
            }
            if (dni && dni.length !== 7) {
                throw new Error('El DNI debe tener 7 dígitos');
            }

            // Preparar los datos para enviar
            const dataToSend = {
                phone,
                address,
                dni,
                profilePic: profilePic || null
            };

            console.log('Enviando datos:', {
                ...dataToSend,
                profilePic: dataToSend.profilePic ? `Base64 image data (${dataToSend.profilePic.length} bytes)...` : null
            });

            // Enviar todos los cambios al backend
            const response = await fetch(`http://localhost:8000/api/profiles/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(dataToSend),
            });

            const responseData = await response.json();
            console.log('Respuesta del servidor:', responseData);

            if (!response.ok) {
                throw new Error(responseData.details || responseData.error || 'Error al actualizar perfil');
            }
            
            // Actualizar el estado del usuario con la nueva foto
            if (responseData.profile_pic) {
                // Actualizar el estado local
                setProfilePic(responseData.profile_pic);
                
                // Actualizar el contexto de autenticación si está disponible
                if (typeof setUser === 'function') {
                    setUser(prevUser => ({
                        ...prevUser,
                        photoURL: responseData.profile_pic
                    }));
                }
            }

            setSaveStatus({ type: 'success', message: 'Todos los cambios guardados correctamente' });
            setTimeout(() => setSaveStatus(null), 3000);
        } catch (error) {
            console.error('Error al guardar cambios:', error);
            setSaveStatus({ 
                type: 'error', 
                message: error.message || 'Error al guardar los cambios. Por favor, intenta nuevamente.' 
            });
            setTimeout(() => setSaveStatus(null), 3000);
        }
    };

    const closeModal = () => setModalOpen(false);
    const openModal = () => setModalOpen(true);

    const tabs = [
        { id: "perfil", label: "Perfil", icon: <User size={18} /> },
        { id: "configuracion", label: "Configuración", icon: <Settings size={18} /> },
        { id: "pedidos", label: "Pedidos", icon: <ShoppingBag size={18} /> },
    ];

    // Si no hay usuario, mostrar un mensaje de carga
    if (!user) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Cargando...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <style>{styles}</style>
            <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row font-sans overflow-hidden">
                {/* Sidebar */}
                <aside className="w-full md:w-64 bg-white shadow-xl p-4 md:p-6 flex flex-row md:flex-col justify-between items-center md:items-start rounded-b-3xl md:rounded-tr-3xl md:rounded-br-3xl">
                    <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0">
                        <div className="text-center md:mb-8 md:ml-[40%] md:mr-0">
                            <div className="relative w-16 h-16 md:w-20 md:h-20 mx-auto">
                                <img
                                    src={profilePic}
                                    alt="Avatar"
                                    className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-blue-500 object-cover"
                                />
                                <label htmlFor="profile-pic-upload" className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow cursor-pointer hover:bg-blue-100 transition border border-gray-200">
                                    <ImageIcon size={16} className="text-blue-600" />
                                    <input
                                        id="profile-pic-upload"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleProfilePicChange}
                                    />
                                </label>
                            </div>
                            <h2 className="mt-2 md:mt-3 font-bold text-gray-800 text-sm md:text-base">
                                {name || "Usuario"}
                            </h2>
                            <p className="text-xs md:text-sm text-gray-500">Mi cuenta</p>
                        </div>

                        <nav className="flex md:flex-col gap-2 md:space-y-2 w-full md:w-[120%] md:ml-auto">
                            {tabs.map(({ id, label, icon }) => (
                                <button
                                    key={id}
                                    onClick={() => setSelectedTab(id)}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition text-sm md:text-base w-full md:w-[100%] ${
                                        selectedTab === id
                                        ? "bg-blue-100 text-blue-700 font-semibold"
                                        : "hover:bg-gray-100 text-gray-700"
                                        }`}
                                >
                                    {icon}
                                    <span className="hidden md:inline">{label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>

    {/* Botones SIEMPRE ARRIBA */}
    <div className="flex md:flex-col gap-2 w-full md:w-[120%] md:ml-[-2%] mb-6">
        <button
            onClick={openModal}
            className="flex items-center justify-center gap-2 text-red-600 hover:text-red-700 transition text-sm md:text-base w-full md:w-[80%] px-3 py-2 rounded-lg hover:bg-red-50"
        >
            <LogOut size={18} />
            <span className="hidden md:inline">Cerrar sesión</span>
        </button>
        <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 transition text-sm md:text-base w-full md:w-[80%] px-3 py-2 rounded-lg hover:bg-blue-50"
        >
            <ArrowLeft size={18} />
            <span className="hidden md:inline">Volver atrás</span>
        </button>
    </div>

                </aside>

                {/* Main Content */}
                <main className="flex-1 p-4 md:p-10 overflow-hidden">
                    <div className="bg-white p-4 md:p-6 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-center mb-6 md:mb-8">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
                                Hola, {name?.split(" ")[0] || "Usuario"}
                            </h1>
                            <p className="text-sm md:text-base text-gray-500">¿Listo para gestionar tu cuenta?</p>
                        </div>
                    </div>

                    {selectedTab === "perfil" && (
                        <div className="space-y-6 overflow-hidden">
                            <h2 className="text-xl font-semibold text-blue-700">Información personal</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Nombre completo */}
                                <div className="relative flex items-center bg-gray-50 p-2 rounded-xl shadow-sm border border-gray-200">
                                    <span className="text-blue-500 ml-2 mr-3">
                                        <User size={20} />
                                    </span>
                                    <input
                                        className="w-full bg-transparent outline-none text-gray-800 py-2 px-1 text-base placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-xl"
                                        placeholder="Nombre completo"
                                        value={name}
                                        onChange={e => updateData("name", e.target.value)}
                                    />
                                </div>
                                {/* Teléfono */}
                                <div className="relative flex items-center bg-gray-50 p-2 rounded-xl shadow-sm border border-gray-200">
                                    <span className="text-blue-500 ml-2 mr-3">
                                        <Phone size={20} />
                                    </span>
                                    <input
                                        className="w-full bg-transparent outline-none text-gray-800 py-2 px-1 text-base placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-xl"
                                        placeholder="Teléfono"
                                        value={phone}
                                        onChange={e => updateData("phone", e.target.value)}
                                        maxLength={9}
                                    />
                                </div>
                                {/* Dirección */}
                                <div className="relative flex items-center bg-gray-50 p-2 rounded-xl shadow-sm border border-gray-200">
                                    <span className="text-blue-500 ml-2 mr-3">
                                        <MapPin size={20} />
                                    </span>
                                    <input
                                        className="w-full bg-transparent outline-none text-gray-800 py-2 px-1 text-base placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-xl"
                                        placeholder="Dirección"
                                        value={address}
                                        onChange={e => updateData("address", e.target.value)}
                                    />
                                </div>
                                {/* DNI */}
                                <div className="relative flex items-center bg-gray-50 p-2 rounded-xl shadow-sm border border-gray-200">
                                    <span className="text-blue-500 ml-2 mr-3">
                                        <CreditCard size={20} />
                                    </span>
                                    <input
                                        className="w-full bg-transparent outline-none text-gray-800 py-2 px-1 text-base placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-xl"
                                        placeholder="DNI"
                                        value={dni}
                                        onChange={e => updateData("dni", e.target.value)}
                                        maxLength={7}
                                    />
                                </div>
                                {/* Correo electrónico */}
                                <div className="relative flex items-center bg-gray-50 p-2 rounded-xl shadow-sm border border-gray-200 col-span-1 md:col-span-2">
                                    <span className="text-blue-500 ml-2 mr-3">
                                        <Lock size={20} />
                                    </span>
                                    <input
                                        className="w-full bg-transparent outline-none text-gray-800 py-2 px-1 text-base placeholder-gray-400 cursor-not-allowed focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-xl"
                                        placeholder="Correo electrónico"
                                        value={email}
                                        readOnly
                                    />
                                </div>
                            </div>

                            {/* Botón de guardar cambios y mensaje de estado */}
                            <div className="flex flex-col items-end gap-2 mt-6">
                                {saveStatus && (
                                    <div className={`px-4 py-2 rounded-lg ${
                                        saveStatus.type === 'success' 
                                            ? 'bg-green-100 text-green-700' 
                                            : saveStatus.type === 'error'
                                            ? 'bg-red-100 text-red-700'
                                            : 'bg-blue-100 text-blue-700'
                                    }`}>
                                        {saveStatus.message}
                                    </div>
                                )}
                            <button
                                    onClick={handleSaveChanges}
                                    disabled={saveStatus?.type === 'loading'}
                                    className={`px-6 py-2 bg-blue-600 text-white rounded-lg transition flex items-center gap-2 ${
                                        saveStatus?.type === 'loading' 
                                            ? 'opacity-50 cursor-not-allowed' 
                                            : 'hover:bg-blue-700'
                                    }`}
                                >
                                    {saveStatus?.type === 'loading' ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Guardando...
                                        </>
                                    ) : (
                                        <>
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                Guardar cambios
                                        </>
                                    )}
                            </button>
                            </div>
                        </div>
                    )}

                    {selectedTab === "configuracion" && (
                        <div>
                            <h2 className="text-xl font-semibold text-blue-700">Configuración</h2>
                            <p className="text-gray-600 mt-2 mb-6">Aquí puedes personalizar tus preferencias.</p>

                            <div className="flex flex-col md:flex-row gap-8 w-full">
                                <div className="flex-1 space-y-6 min-w-0">
                                    {/* SMS */}
                                    <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow">
                                        <span className="text-gray-800 font-medium">Recibir SMS</span>
                                        <button
                                            type="button"
                                            onClick={() => setSmsEnabled(!smsEnabled)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                                smsEnabled ? 'bg-blue-600' : 'bg-gray-300'
                                            }`}
                                        >
                                            <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                                                smsEnabled ? 'translate-x-6' : 'translate-x-1'
                                            }`} />
                                        </button>
                                    </div>

                                    {/* Notificaciones */}
                                    <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow">
                                        <span className="text-gray-800 font-medium">Notificaciones push</span>
                                        <button
                                            type="button"
                                            onClick={() => setPushEnabled(!pushEnabled)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                                pushEnabled ? 'bg-blue-600' : 'bg-gray-300'
                                            }`}
                                        >
                                            <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                                                pushEnabled ? 'translate-x-6' : 'translate-x-1'
                                            }`} />
                                        </button>
                                    </div>

                                    {/* Método de pago */}
                                    <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow">
                                        <span className="text-gray-800 font-medium">Método de pago guardado</span>
                                        <button
                                            type="button"
                                            onClick={() => setSavedPaymentEnabled(!savedPaymentEnabled)}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                                savedPaymentEnabled ? 'bg-blue-600' : 'bg-gray-300'
                                            }`}
                                        >
                                            <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                                                savedPaymentEnabled ? 'translate-x-6' : 'translate-x-1'
                                            }`} />
                                        </button>
                                    </div>

                                    {/* Mostrar tarjetas guardadas */}
                                    {savedCards.length > 0 && (
                                        <div className="bg-white p-4 rounded-xl shadow">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Tarjetas guardadas</h3>
                                            <div className="max-h-[300px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                                                {savedCards.map((card) => (
                                                    <div key={card.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                                        <div className="flex items-center gap-3 min-w-0 flex-1">
                                                            <img 
                                                                src={card.card_type === 'visa' 
                                                                    ? "https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
                                                                    : "https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
                                                                } 
                                                                alt={card.card_type} 
                                                                className="h-6 w-auto flex-shrink-0"
                                                            />
                                                            <div className="min-w-0 flex-1">
                                                                <p className="font-medium text-gray-800 truncate">
                                                                    •••• {card.card_number.slice(-4)}
                                                                </p>
                                                                <p className="text-sm text-gray-500 truncate">
                                                                    {card.card_name}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => {
                                                                if (window.confirm('¿Deseas eliminar esta tarjeta?')) {
                                                                    // Llamar a la API para eliminar la tarjeta
                                                                }
                                                            }}
                                                            className="text-red-600 hover:text-red-700 flex-shrink-0 ml-2 p-2 hover:bg-red-50 rounded-lg transition"
                                                        >
                                                            Eliminar
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 flex items-stretch min-w-0">
                                    <div className="bg-white p-8 rounded-2xl shadow-lg w-full flex flex-col justify-center h-full min-h-[340px] min-w-0">
                                        <h3 className="text-2xl font-bold text-blue-700 mb-4 text-center">Método de pago</h3>
                                        <form onSubmit={handleSaveCard} className="space-y-6">
                                            {/* Selección de tipo de tarjeta */}
                                            <div className="flex gap-4 items-center justify-center">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedCardType('visa')}
                                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition shadow-sm focus:outline-none ${
                                                        selectedCardType === 'visa'
                                                            ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-300'
                                                            : 'bg-gray-50 border-gray-300'
                                                    }`}
                                                >
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" className="h-6 w-auto" />
                                                    <span className="text-blue-700 font-semibold">Visa</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedCardType('mastercard')}
                                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition shadow-sm focus:outline-none ${
                                                        selectedCardType === 'mastercard'
                                                            ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-300'
                                                            : 'bg-gray-50 border-gray-300'
                                                    }`}
                                                >
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" className="h-6 w-auto" />
                                                    <span className="text-yellow-700 font-semibold">Mastercard</span>
                                                </button>
                                            </div>

                                            <div>
                                                <label className="block text-base font-semibold text-gray-700 mb-2">Nombre en la tarjeta</label>
                                                <input
                                                    type="text"
                                                    value={cardName}
                                                    onChange={(e) => setCardName(e.target.value)}
                                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                                    placeholder="Nombre completo"
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-base font-semibold text-gray-700 mb-2">Número de tarjeta</label>
                                                <input
                                                    type="text"
                                                    value={cardNumber}
                                                    onChange={(e) => {
                                                        const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                                                        const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
                                                        setCardNumber(formatted);
                                                    }}
                                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                                    placeholder="1234 5678 9012 3456"
                                                    maxLength={19}
                                                    required
                                                />
                                            </div>

                                            <div className="flex gap-4">
                                                <div className="flex-1">
                                                    <label className="block text-base font-semibold text-gray-700 mb-2">Expiración</label>
                                                    <input
                                                        type="text"
                                                        value={cardExpiry}
                                                        onChange={(e) => {
                                                            const value = e.target.value.replace(/\D/g, '').slice(0, 4);
                                                            if (value.length > 2) {
                                                                setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
                                                            } else {
                                                                setCardExpiry(value);
                                                            }
                                                        }}
                                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                                        placeholder="MM/AA"
                                                        maxLength={5}
                                                        required
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <label className="block text-base font-semibold text-gray-700 mb-2">CVV</label>
                                                    <input
                                                        type="password"
                                                        value={cardCvv}
                                                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                                        placeholder="123"
                                                        maxLength={4}
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-lg font-semibold shadow"
                                            >
                                                Guardar método de pago
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                   {selectedTab === "pedidos" && (
    <div className="space-y-6">
        <h2 className="text-xl font-semibold text-blue-700">Mis Pedidos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Lista de pedidos */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Pedidos recientes</h3>
                <div className="space-y-4">
                    {orders.length > 0 ? (
                        orders.map((order) => (
                            <div
                                key={order.id}
                                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition"
                                onClick={() => setSelectedOrder(order)}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-medium text-gray-800">Pedido #{order.id}</p>
                                        <p className="text-sm text-gray-500">
                                            <strong>Fecha de compra:</strong>{" "}
                                            {order.created_at
                                                ? new Date(order.created_at).toLocaleString()
                                                : "Sin fecha"}
                                        </p>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        order.status === 'completed' ? 'bg-green-100 text-green-800' :
                                        order.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {order.status === 'completed' ? 'Entregado' :
                                         order.status === 'in_progress' ? 'En progreso' :
                                         'Pendiente'}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-center py-4">
                            No hay pedidos recientes
                        </p>
                    )}
                </div>
            </div>

            {/* Detalles del pedido seleccionado */}
            {selectedOrder && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        Detalles del pedido #{selectedOrder.id}
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-500">Estado</p>
                            <p className="font-medium text-gray-800">
                                {selectedOrder.status === 'completed' ? 'Entregado' :
                                 selectedOrder.status === 'in_progress' ? 'En progreso' :
                                 'Pendiente'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Fecha de compra</p>
                            <p className="font-medium text-gray-800">
                                {selectedOrder.created_at
                                    ? new Date(selectedOrder.created_at).toLocaleString()
                                    : "Sin fecha"}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Dirección de entrega</p>
                            <p className="font-medium text-gray-800">{selectedOrder.delivery_address}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total</p>
                            <p className="font-medium text-gray-800">S/ {selectedOrder.total}</p>
                        </div>

                        {/* Mapa de seguimiento simulado */}
                        <div>
                            <p className="text-sm text-gray-500 mb-2">Seguimiento del pedido</p>
                            <div className="w-full h-180 rounded-lg overflow-hidden mb-4">
                                <PedidoMap status={selectedOrder.status} />
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                                <div
                                    className={`bg-blue-500 h-3 rounded-full`}
                                    style={{
                                        width:
                                            selectedOrder.status === 'completed'
                                                ? '100%'
                                                : selectedOrder.status === 'in_progress'
                                                ? '60%'
                                                : '10%',
                                        transition: 'width 1s'
                                    }}
                                ></div>
                            </div>
                            <div className="flex justify-between text-xs text-gray-600">
                                <span>Lima</span>
                                <span>Piura</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    </div>
)}                </main>

                {/* Modal de cierre de sesión */}
                {isModalOpen && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
                        <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center space-y-4">
                            <AlertTriangle size={48} className="mx-auto text-red-600" />
                            <h2 className="text-xl font-bold text-gray-900">¿Cerrar sesión?</h2>
                            <p className="text-gray-600">Esta acción finalizará tu sesión actual.</p>
                            <div className="flex justify-center gap-4 mt-6">
                                <button
                                    onClick={closeModal}
                                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={async () => {
                                        await logout();
                                        closeModal();
                                        navigate('/login');
                                    }}
                                    className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                                >
                                    Cerrar sesión
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

// Envolver el componente Perfil con ErrorBoundary
const PerfilWithErrorBoundary = () => (
    <ErrorBoundary>
        <Perfil />
    </ErrorBoundary>
);

export default PerfilWithErrorBoundary;
