import { useState, useContext, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, MapPin, User, CreditCard, CheckCircle2, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import '../App.css';
import { AuthContext } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const paymentMethods = [
  { id: 1, name: "Tarjeta", icon: <CreditCard size={22} />, fields: ["Número", "CVV", "Expiración"] },
  { id: 2, name: "Pago con QR", icon: <QrCode size={22} />, fields: ["qr"] },
  { id: 3, name: "Efectivo", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="12" cy="12" r="3"/></svg>, fields: [] },
];

function App() {
  const { cartItems, removeItem, updateItemQuantity, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    address: "",
    notes: "",
    payment: { method: "", details: {} },
    contact: { name: "", phone: "", email: "" }
  });
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "",
    cvv: "",
    expiry: "",
    email: "",
    qr: ""
  });
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + (item.precio * (item.cantidad || 1)), 0);

  const isStep1Valid = cartItems.length > 0;
const isStep2Valid =
  (formData.address || "").trim() &&
  (formData.contact.name || "").trim() &&
  (formData.contact.phone || "").trim() &&
  formData.payment.method &&
  (
    (formData.payment.method === "Tarjeta" &&
      (paymentDetails.cardNumber || "").trim() &&
      (paymentDetails.cvv || "").trim() &&
      (paymentDetails.expiry || "").trim()
    ) ||
    formData.payment.method === "Pago con QR" ||
    formData.payment.method === "Efectivo"
  );
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      contact: {
        ...formData.contact,
        [name]: value
      }
    });
  };

  function getValidationMessage() {
  if (!(formData.address || "").trim()) return "Debes ingresar una dirección de entrega.";
  if (!(formData.contact.name || "").trim()) return "Debes ingresar tu nombre de contacto.";
  if (!(formData.contact.phone || "").trim()) return "Debes ingresar tu teléfono de contacto.";
  if (!formData.payment.method) return "Debes seleccionar un método de pago.";
  if (formData.payment.method === "Tarjeta") {
    if (!(paymentDetails.cardNumber || "").trim()) return "Debes ingresar el número de tarjeta.";
    if (!(paymentDetails.cvv || "").trim()) return "Debes ingresar el CVV.";
    if (!(paymentDetails.expiry || "").trim()) return "Debes ingresar la fecha de expiración.";
  }
  return "";
}
  const handlePaymentDetailChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails({
      ...paymentDetails,
      [name]: value
    });
  };

  const updateQuantity = (id, action) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;
    const newQty = action === 'increase' ? item.cantidad + 1 : Math.max(item.cantidad - 1, 1);
    updateItemQuantity(id, newQty);
  };

  const removeCartItem = (id) => {
    removeItem(id);
  };

  const handleCancel = () => {
    clearCart();
    navigate('/');
  };

  
  const resetOrder = () => {
    clearCart();
    setStep(1);
    setFormData({
      address: "",
      notes: "",
      payment: { method: "", details: {} },
      contact: { name: "", phone: "", email: "" }
    });
    setPaymentDetails({
      cardNumber: "",
      cvv: "",
      expiry: "",
      email: "",
      qr: ""
    });
  };

  const loadProfileAddress = async () => {
  try {
    const response = await fetch(`http://localhost:8000/api/profiles/${user.id}`);
    if (response.ok) {
      const data = await response.json();
      setFormData(prev => ({
        ...prev,
        address: data.address || ""
      }));
    }
  } catch (error) {
    console.error('Error cargando dirección del perfil:', error);
  }
};

const loadProfileData = async () => {
  try {
    const token = user?.token || localStorage.getItem('token');
const response = await fetch(`http://localhost:8000/api/profiles/${user.id}`, {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }
});
    if (response.ok) {
      const data = await response.json();
      setFormData(prev => ({
        ...prev,
        address: data.address || "",
        contact: {
          ...prev.contact,
          name: user.displayName || "",
          phone: data.phone || "",
          email: user.email || ""
        }
      }));
    }
  } catch (error) {
    console.error('Error cargando datos del perfil:', error);
  }
};
  const loadSavedCard = async () => {
    try {
      const token = user?.token || localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/cards/${user.id}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const cards = await response.json();
        if (cards.length > 0) {
          const savedCard = cards[0];
          setPaymentDetails({
            cardNumber: savedCard.card_number,
            cvv: "***",
            expiry: savedCard.expiry_date
          });
        } else {
          // Si no hay tarjetas guardadas
          setPaymentDetails({
            cardNumber: "",
            cvv: "",
            expiry: ""
          });
        }
      } else {
        // Error de autenticación o de backend
        setPaymentDetails({
          cardNumber: "",
          cvv: "",
          expiry: ""
        });
      }
    } catch (error) {
      console.error('Error cargando tarjeta guardada:', error);
      setPaymentDetails({
        cardNumber: "",
        cvv: "",
        expiry: ""
      });
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadProfileData();
      loadSavedCard();
    }
  }, [user]);

  const handlePlaceOrder = async () => {
  try {
    // Construir el objeto del pedido
    const orderData = {
      user_id: user.id,
      total: total + 3.99,
      delivery_address: formData.address,
      contact_name: formData.contact.name,
      contact_phone: formData.contact.phone,
      contact_email: formData.contact.email,
      payment_method: formData.payment.method,
      status: 'in_progress',
      notes: formData.notes,
      items: cartItems.map(item => ({
        item_id: item.id,
        name: item.name, 
        category_type: item.category_type || '', 
        quantity: item.cantidad,
        price: item.precio
      }))
    };

    // Enviar al backend
    const response = await fetch('http://localhost:8000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });

    if (response.ok) {
      // Puedes mostrar un mensaje de éxito o continuar al paso 3
      setStep(3);
    } else {
      alert('Error al guardar el pedido');
    }
  } catch (error) {
    console.error('Error al guardar el pedido:', error);
    alert('Error al guardar el pedido');
  }
};


  return (
    <div className="app-container" style={{ overflowX: 'hidden', width: '100vw', maxWidth: '100%', position: 'relative', left: 0, right: 0 }}>
      <Navbar />
      <div className="checkout-view" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', paddingTop: '0px', marginTop: '0px', width: '100%', position: 'fixed', left: 0, right: 0 }}>
        <div className="checkout-container" style={{ maxWidth: 1100, width: '90%', margin: '2rem auto', borderRadius: 24, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          <div className="checkout-header" style={{ padding: '2rem 2rem 1rem 2rem', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 0 }}>Finaliza tu compra</h2>
            <div className="checkout-steps" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2.5rem', marginTop: '1.5rem' }}>
              <div className={`step${step === 1 ? ' active' : ''}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span className="step-icon" style={{ background: step === 1 ? 'var(--primary)' : '#f1f5f9', color: step === 1 ? '#fff' : '#64748b', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}><ShoppingCart size={24} /></span>
                <span className="step-text" style={{ fontWeight: step === 1 ? 700 : 500, color: step === 1 ? 'var(--primary)' : '#64748b' }}>Pedido</span>
              </div>
              <div className="step-line" style={{ width: 48, height: 2, background: '#e2e8f0' }}></div>
              <div className={`step${step === 2 ? ' active' : ''}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span className="step-icon" style={{ background: step === 2 ? 'var(--primary)' : '#f1f5f9', color: step === 2 ? '#fff' : '#64748b', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}><User size={24} /></span>
                <span className="step-text" style={{ fontWeight: step === 2 ? 700 : 500, color: step === 2 ? 'var(--primary)' : '#64748b' }}>Datos</span>
              </div>
              <div className="step-line" style={{ width: 48, height: 2, background: '#e2e8f0' }}></div>
              <div className={`step${step === 3 ? ' active' : ''}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span className="step-icon" style={{ background: step === 3 ? 'var(--primary)' : '#f1f5f9', color: step === 3 ? '#fff' : '#64748b', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}><CheckCircle2 size={24} /></span>
                <span className="step-text" style={{ fontWeight: step === 3 ? 700 : 500, color: step === 3 ? 'var(--primary)' : '#64748b' }}>Confirmar</span>
              </div>
            </div>
          </div>

          <div className="checkout-content" style={{
            display: 'flex',
            flexDirection: window.innerWidth < 700 ? 'column' : 'row',
            gap: window.innerWidth < 700 ? 0 : 48,
            padding: window.innerWidth < 700 ? 0 : 48,
            background: 'var(--secondary)',
            borderRadius: 0,
            position: 'relative',
            minHeight: window.innerWidth < 700 ? 0 : 600
          }}>
            <div style={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              marginBottom: window.innerWidth < 700 ? 32 : 0
            }}>
              <div className="checkout-form" style={{
                flex: 1,
                minWidth: 0,
                maxWidth:
                  step === 2
                    ? (window.innerWidth < 700 ? '100%' : 800)
                    : step === 3
                      ? (window.innerWidth < 700 ? '100%' : 800)
                      : (window.innerWidth < 700 ? '100%' : 600),
                maxHeight: window.innerWidth < 700 ? 'none' : '70vh',
                overflowY: window.innerWidth < 700 ? 'visible' : 'auto',
                padding: window.innerWidth < 700 ? '24px 8px 16px 8px' : '48px 48px 32px 48px',
                scrollbarWidth: 'thin',
                scrollbarColor: 'var(--primary) #e2e8f0',
                background: '#fff',
                borderRadius: window.innerWidth < 700 ? 0 : 24,
                boxShadow: window.innerWidth < 700 ? 'none' : '0 2px 8px rgba(0,0,0,0.04)',
                marginRight:
  (step === 2 || step === 3)
    ? (window.innerWidth >= 700 ? 'auto' : 0)
    : (window.innerWidth < 700 ? 0 : 24),
marginLeft:
  (step === 2 || step === 3) && window.innerWidth >= 700
    ? 'auto'
    : 0,
display: 'flex',
flexDirection: 'column',
                alignItems: (step === 2 || step === 3) && window.innerWidth >= 700 ? 'center' : 'stretch',
              }}>
                {step === 1 && (
                  <div className="section" style={{ background: 'transparent', borderRadius: 0, padding: 0, marginBottom: 0 }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)', marginTop: 6, marginBottom: 24 }}>
                      <ShoppingCart size={20} /> Resumen del pedido
                    </h3>
                    {cartItems.length === 0 ? (
                      <div className="empty-cart" style={{ textAlign: 'center', padding: 32 }}>
                        <p style={{ color: '#64748b', fontWeight: 500 }}>Tu carrito está vacío</p>
                      </div>
                    ) : (
                      <div className="cart-items" style={{ display: 'flex', flexDirection: 'column', gap: 40, marginTop: 0 }}>
                        {cartItems.map(item => (
                          <div key={item.id} className="cart-item" style={{ display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', padding: '40px 36px', gap: 40, position: 'relative', marginTop: 8 }}>
                            {item.imgUrl && (
                              <img src={item.imgUrl} alt={item.nombre} style={{ width: 100, height: 100, borderRadius: 16, objectFit: 'cover', border: '1px solid #e2e8f0', marginRight: 32 }} />
                            )}
                            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                              <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginBottom: 6 }}>
                                <button onClick={() => updateQuantity(item.id, 'decrease')} style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid #e2e8f0', background: '#f8fafc', color: 'var(--primary)', fontWeight: 700, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, marginRight: 6 }}>-</button>
                                <span style={{ minWidth: 28, textAlign: 'center', fontWeight: 600, fontSize: 17 }}>{item.cantidad || 1}</span>
                                <button onClick={() => updateQuantity(item.id, 'increase')} style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid #e2e8f0', background: '#f8fafc', color: 'var(--primary)', fontWeight: 700, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, marginLeft: 6 }}>+</button>
                              </div>
                              <div style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text)', marginBottom: 6 }}>{item.nombre}</div>
                              <div style={{ color: '#64748b', fontSize: 15 }}>S/ {item.precio} c/u</div>
                            </div>
                            <div style={{ position: 'absolute', top: 24, right: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 20 }}>S/ {(item.precio * item.cantidad).toFixed(2)}</span>
                              <button className="remove-btn" onClick={() => removeCartItem(item.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: 22, borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s', padding: 0 }} title="Eliminar"><svg width="20" height="20" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {step === 2 && (
                  <form>
                    <div className="section" style={{ background: 'transparent', borderRadius: 0, padding: 0, marginBottom: 0 }}>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)', marginTop: 18, marginBottom: 32 }}><MapPin size={20} /> Dirección de entrega</h3>
                      <div style={{ display: 'flex', gap: 24, flexDirection: window.innerWidth < 700 ? 'column' : 'row' }}>
                        <input type="text" name="address" placeholder="Calle, número, departamento" value={formData.address} onChange={handleInputChange} required style={{ flex: 1, borderRadius: 14, border: '1px solid #e2e8f0', padding: '1.1rem', fontSize: 17, minWidth: 0 }} />
                          
                      </div>
                    </div>
                    <div className="section" style={{ background: 'transparent', borderRadius: 0, padding: 0, marginBottom: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: window.innerWidth < 700 ? '1.1rem' : '1.2rem', color: 'var(--primary)', marginTop: 44, marginBottom: 0 }}><User size={20} /> Contacto</h3>
                        <button 
                          onClick={loadProfileData}
                          style={{
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: 12,
                            padding: '8px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            color: 'var(--primary)',
                            fontWeight: 600,
                            fontSize: window.innerWidth < 700 ? 13 : 14
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
                            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
                            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
                          </svg>
                          Cargar datos de contacto
                        </button>
                      </div>
                      <div className="form-group" style={{ display: 'flex', gap: 24, flexDirection: window.innerWidth < 700 ? 'column' : 'row' }}>
                        <div className="input-wrapper" style={{ flex: 1, minWidth: 0 }}>
                          <label style={{ display: 'block', marginBottom: 8, color: 'var(--text)', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>Nombre completo</label>
                          <input type="text" name="name" placeholder="Tu nombre" value={formData.contact.name} onChange={handleContactChange} required style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17 }} />
                        </div>
                        <div className="input-wrapper" style={{ flex: 1, minWidth: 0 }}>
                          <label style={{ display: 'block', marginBottom: 8, color: 'var(--text)', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>Teléfono</label>
                          <input type="tel" name="phone" placeholder="Tu número" value={formData.contact.phone} onChange={handleContactChange} required style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17 }} />
                        </div>
                      </div>
                      <div className="input-wrapper" style={{ marginTop: 24, minWidth: 0 }}>
                        <label style={{ display: 'block', marginBottom: 8, color: 'var(--text)', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>Correo electrónico</label>
                        <input type="email" name="email" placeholder="tu@email.com" value={formData.contact.email} onChange={handleContactChange} required style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17 }} />
                      </div>
                    </div>
                    <div className="section" style={{ background: 'transparent', borderRadius: 0, padding: 0, marginBottom: 0 }}>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)', marginTop: 44, marginBottom: 32 }}><CreditCard size={20} /> Método de pago</h3>
                      <div className="payment-methods" style={{ display: 'flex', gap: 24, flexDirection: window.innerWidth < 1100 ? 'column' : 'row', marginBottom: 36 }}>
                        {paymentMethods.map(method => (
                          <div key={method.id} className={`payment-card ${formData.payment.method === method.name ? 'selected' : ''}`} onClick={() => setFormData({ ...formData, payment: { ...formData.payment, method: method.name } })} style={{ flex: 1, background: '#fff', border: formData.payment.method === method.name ? '2px solid var(--primary)' : '2px solid #e2e8f0', borderRadius: 14, padding: '1.5rem 2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer', boxShadow: formData.payment.method === method.name ? '0 4px 12px rgba(37,99,235,0.08)' : 'none', transition: 'border 0.2s, box-shadow 0.2s', minHeight: 110, minWidth: 200 }}>
                            <span className="payment-icon">{method.icon}</span>
                            <span style={{ fontWeight: 600, fontSize: 16, textAlign: 'center' }}>{method.name}</span>
                          </div>
                        ))}
                      </div>
                      {formData.payment.method === "Tarjeta" && (
                        <div className="card-fields" style={{ 
                          background: '#fff', 
                          padding: window.innerWidth < 700 ? '20px 16px' : '28px', 
                          borderRadius: 14, 
                          marginTop: 24, 
                          width: '100%' 
                        }}>
                          <button 
                            onClick={loadSavedCard}
                            style={{
                              width: '100%',
                              background: '#f8fafc',
                              border: '1px solid #e2e8f0',
                              borderRadius: 12,
                              padding: '12px',
                              marginBottom: 20,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: 8,
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              color: 'var(--primary)',
                              fontWeight: 600,
                              fontSize: window.innerWidth < 700 ? 14 : 15
                            }}
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
                              <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
                              <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
                            </svg>
                            Cargar medio de pago preferido
                          </button>
                          <div className="input-wrapper">
                            <label style={{ display: 'block', marginBottom: 8, color: 'var(--text)', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>Número de tarjeta</label>
                            <input type="text" name="cardNumber" placeholder="1234 5678 9012 3456" value={paymentDetails.cardNumber} onChange={handlePaymentDetailChange} required style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17 }} />
                          </div>
                          <div className="small-inputs" style={{ display: 'flex', gap: window.innerWidth < 700 ? 12 : 24, marginTop: 14, flexDirection: window.innerWidth < 700 ? 'column' : 'row' }}>
                            <div className="input-wrapper" style={{ flex: 1 }}>
                              <label style={{ display: 'block', marginBottom: 8, color: 'var(--text)', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>CVV</label>
                              <input type="text" name="cvv" placeholder="123" value={paymentDetails.cvv} onChange={handlePaymentDetailChange} required style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17 }} />
                            </div>
                            <div className="input-wrapper" style={{ flex: 1 }}>
                              <label style={{ display: 'block', marginBottom: 8, color: 'var(--text)', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>Expiración</label>
                              <input type="text" name="expiry" placeholder="MM/AA" value={paymentDetails.expiry} onChange={handlePaymentDetailChange} required style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17 }} />
                            </div>
                          </div>
                        </div>
                      )}
                      {formData.payment.method === "Pago con QR" && (
                        <div className="input-wrapper" style={{ 
                          marginTop: 24, 
                          textAlign: 'center', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          width: '100%',
                          padding: window.innerWidth < 700 ? '20px 16px' : '28px',
                          background: '#fff',
                          borderRadius: 14
                        }}>
                          <p style={{ color: '#64748b', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16, marginBottom: 12 }}>Escanea el código QR para pagar con tu app bancaria.</p>
                          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 12 }}>
                            <QrCode size={window.innerWidth < 700 ? 48 : 64} color="var(--primary)" />
                          </div>
                          <input type="text" name="qr" placeholder="Referencia de pago (opcional)" style={{ width: '100%', borderRadius: 14, border: '1px solid #e2e8f0', padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 15 : 17, maxWidth: window.innerWidth < 700 ? '100%' : 320 }} />
                        </div>
                      )}
                    </div>
                    <div className="section" style={{ background: 'transparent', borderRadius: 0, padding: 0, marginBottom: 0 }}>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary)', marginTop: 44, marginBottom: 18 }}>Notas adicionales</h3>
                      <div className="input-wrapper" style={{ marginBottom: 48, padding: '0 0 16px 0', minHeight: 110 }}>
                        <textarea name="notes" placeholder="Ej: Sin cebolla, tocar timbre 3 veces..." value={formData.notes} onChange={handleInputChange} style={{ width: '100%', borderRadius: 14, border: '1.5px solid #cbd5e1', padding: '1.2rem 1.1rem', fontSize: 17, minHeight: 120, background: '#f8fafc', boxSizing: 'border-box', resize: 'vertical', outline: 'none', lineHeight: 1.6, overflow: 'auto', maxHeight: 300, marginBottom: 24 }} />
                      </div>
                    </div>
                  </form>
                )}
                {step === 3 && (
                  <div className="section" style={{ 
                    background: 'var(--secondary)', 
                    borderRadius: window.innerWidth < 700 ? 0 : 16, 
                    padding: window.innerWidth < 700 ? '24px 16px' : '32px', 
                    marginBottom: window.innerWidth < 700 ? 0 : 32, 
                    textAlign: 'center',
                    width: '100%',
                    maxWidth: window.innerWidth < 700 ? '100%' : 800
                  }}>
                    <div className="confirmation-header" style={{ marginBottom: window.innerWidth < 700 ? 24 : 32, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <CheckCircle2 size={window.innerWidth < 700 ? 40 : 48} color="var(--primary)" style={{ marginBottom: window.innerWidth < 700 ? 8 : 12 }} />
                      <h2 style={{ fontSize: window.innerWidth < 700 ? '1.8rem' : '2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: window.innerWidth < 700 ? 6 : 8 }}>¡Pedido confirmado!</h2>
                      <p style={{ color: '#64748b', fontWeight: 500, fontSize: window.innerWidth < 700 ? 14 : 16 }}>Gracias {formData.contact.name}</p>
                    </div>
                    <div className="order-details" style={{ marginBottom: window.innerWidth < 700 ? 24 : 40, textAlign: 'left', paddingLeft: window.innerWidth < 700 ? 4 : 8 }}>
                      <h3 style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: window.innerWidth < 700 ? 16 : 20, fontSize: window.innerWidth < 700 ? 18 : 22 }}>Detalles del envío</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, fontSize: window.innerWidth < 700 ? 14 : 16 }}><MapPin size={18} style={{ minWidth: 18 }} /><span style={{ color: '#1e293b' }}><strong>Dirección:</strong> {formData.address}</span></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, fontSize: window.innerWidth < 700 ? 14 : 16 }}><User size={18} style={{ minWidth: 18 }} /><span style={{ color: '#1e293b' }}><strong>Contacto:</strong> {formData.contact.phone}</span></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, fontSize: window.innerWidth < 700 ? 14 : 16 }}><CreditCard size={18} style={{ minWidth: 18 }} /><span style={{ color: '#1e293b' }}><strong>Pago:</strong> {formData.payment.method}</span></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 0, fontSize: window.innerWidth < 700 ? 14 : 16 }}><span style={{ minWidth: 18, display: 'inline-block' }}></span><span style={{ color: '#1e293b' }}><strong>Notas:</strong> {formData.notes || "Ninguna"}</span></div>
                    </div>
                    <div className="order-summary" style={{ 
                      background: '#fff', 
                      borderRadius: window.innerWidth < 700 ? 14 : 18, 
                      padding: window.innerWidth < 700 ? '24px 16px' : '32px', 
                      marginBottom: window.innerWidth < 700 ? 24 : 40, 
                      display: 'inline-block', 
                      textAlign: 'left', 
                      minWidth: window.innerWidth < 700 ? '100%' : 320, 
                      boxShadow: '0 2px 8px rgba(37,99,235,0.06)' 
                    }}>
                      <h3 style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: window.innerWidth < 700 ? 14 : 18, fontSize: window.innerWidth < 700 ? 18 : 20 }}>Resumen</h3>
                      {cartItems.map(item => (
                        <div key={item.id} className="order-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, background: '#f8fafc', borderRadius: 10, padding: window.innerWidth < 700 ? '10px 14px' : '12px 18px', fontSize: window.innerWidth < 700 ? 14 : 16 }}>
                          <span>{item.nombre} <span style={{ color: '#64748b', fontWeight: 600 }}>x{item.cantidad || 1}</span></span>
                          <span style={{ fontWeight: 700, color: 'var(--primary)' }}>S/ {(item.precio * (item.cantidad || 1)).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="order-total" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 800, fontSize: window.innerWidth < 700 ? 18 : 20, marginTop: window.innerWidth < 700 ? 18 : 22 }}>
                        <span>Total:</span>
                        <span style={{ color: 'var(--primary)' }}>S/ {(total + 3.99).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {(step === 1 || step === 2 || step === 3) && (
                <div style={{
                  display: 'flex',
                  gap: window.innerWidth < 700 ? 12 : 24,
                  justifyContent: 'center',
                  background: 'var(--secondary)',
                  borderRadius: 0,
                  padding: window.innerWidth < 700 ? '20px 16px' : '24px 0',
                  position: 'sticky',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  width: '100%',
                  zIndex: 10,
                  boxShadow: '0 -2px 12px rgba(0,0,0,0.04)',
                  flexDirection: window.innerWidth < 700 ? 'column' : 'row'
                }}>
                  {step === 1 && (
                    <>
                      <button className="back-btn" onClick={() => navigate('/')} type="button" style={{ minWidth: window.innerWidth < 700 ? '100%' : 160, borderRadius: 14, background: '#fff', border: '2px solid var(--primary)', color: 'var(--primary)', fontWeight: 700, padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 16 : 18, cursor: 'pointer' }}>Volver al inicio</button>
                      <button className="clear-btn" onClick={clearCart} type="button" style={{ minWidth: window.innerWidth < 700 ? '100%' : 160, borderRadius: 14, background: '#fff', border: '2px solid #ef4444', color: '#ef4444', fontWeight: 700, padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 16 : 18, cursor: 'pointer' }}>Vaciar carrito</button>
                      <button className="confirm-btn" onClick={() => setStep(2)} type="button" disabled={!isStep1Valid} style={{ minWidth: window.innerWidth < 700 ? '100%' : 160, borderRadius: 14, background: 'var(--primary)', color: '#fff', fontWeight: 700, padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 16 : 18, border: 'none', cursor: isStep1Valid ? 'pointer' : 'not-allowed', opacity: isStep1Valid ? 1 : 0.6 }}>Siguiente</button>
                    </>
                  )}
 {step === 2 && (
  <div style={{ width: '100%' }}>
    <div
      style={{
        display: 'flex',
        flexDirection: window.innerWidth < 700 ? 'column' : 'row',
        gap: 16,
        justifyContent: 'center', // <-- Cambiado a 'center'
        alignItems: 'flex-start',
        width: '100%',
      }}
    >
      <button
        className="back-btn"
        type="button"
        onClick={() => setStep(1)}
        style={{
          minWidth: window.innerWidth < 700 ? '100%' : 160,
          borderRadius: 14,
          background: '#fff',
          border: '2px solid var(--primary)',
          color: 'var(--primary)',
          fontWeight: 700,
          padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem',
          fontSize: window.innerWidth < 700 ? 16 : 18,
          cursor: 'pointer'
        }}
      >
        Atrás
      </button>
      <button
        className="confirm-btn"
        type="button"
        onClick={handlePlaceOrder}
        disabled={!isStep2Valid}
        style={{
          minWidth: window.innerWidth < 700 ? '100%' : 160,
          borderRadius: 14,
          background: 'var(--primary)',
          color: '#fff',
          fontWeight: 700,
          padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem',
          fontSize: window.innerWidth < 700 ? 16 : 18,
          border: 'none',
          cursor: 'pointer'
        }}
      >
        Comprar
      </button>
    </div>
    {/* Mensaje de validación centrado debajo de los botones */}
    <div
      style={{
        minHeight: 22,
        marginTop: 12,
        textAlign: 'center',
        color: '#dc2626',
        fontSize: 14,
        width: '100%',
        fontWeight: 500,
      }}
    >
      {!isStep2Valid && getValidationMessage()}
    </div>
  </div>
)}
                  {step === 3 && (
                    <>
                     <button
                        className="new-order-btn"
                        onClick={() => {
                          clearCart(); // <-- SOLO aquí limpias el carrito
                          navigate('/');
                        }}
                        type="button"
                        style={{
                          minWidth: window.innerWidth < 700 ? '100%' : 160,
                          borderRadius: 14,
                          background: 'var(--primary)',
                          color: '#fff',
                          fontWeight: 700,
                          padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem',
                          fontSize: window.innerWidth < 700 ? 16 : 18,
                          border: 'none',
                          cursor: 'pointer'
                        }}
                      >
                        Hacer nuevo pedido
                      </button>
                      <button className="track-btn" type="button" onClick={() => {
                        const orderDetails = {
                          id: Date.now(),
                          items: cartItems,
                          total: total + 3.99,
                          address: formData.address,
                          contact: formData.contact,
                          payment: formData.payment,
                          status: 'En camino',
                          estimatedTime: total > 100 ? '5 días' : '30 minutos',
                          createdAt: new Date().toISOString()
                        };
                        navigate('/perfil', { state: { newOrder: orderDetails } });
                      }} style={{ minWidth: window.innerWidth < 700 ? '100%' : 160, borderRadius: 14, background: '#38bdf8', color: '#fff', fontWeight: 700, padding: window.innerWidth < 700 ? '0.9rem' : '1.1rem', fontSize: window.innerWidth < 700 ? 16 : 18, border: 'none', cursor: 'pointer', boxShadow: '0 1px 4px rgba(56,189,248,0.10)' }}>Rastrear pedido</button>
                    </>
                  )}
                </div>
              )}
            </div>
            {step === 1 && (
              <div style={{
                position: window.innerWidth < 700 ? 'static' : 'absolute',
                top: window.innerWidth < 700 ? 'auto' : 110,
                right: window.innerWidth < 700 ? 'auto' : 48,
                minWidth: window.innerWidth < 700 ? '100%' : 340,
                maxWidth: window.innerWidth < 700 ? '100%' : 420,
                background: '#fff',
                borderRadius: window.innerWidth < 700 ? 0 : 18,
                boxShadow: window.innerWidth < 700 ? 'none' : '0 4px 16px rgba(0,0,0,0.10)',
                padding: window.innerWidth < 700 ? '24px 12px 20px 12px' : '32px 40px 24px 40px',
                minHeight: window.innerWidth < 700 ? 0 : 280,
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start'
              }}>
                <div style={{ fontWeight: 800, fontSize: 22, color: 'var(--primary)', marginBottom: 16, textAlign: 'center', letterSpacing: 1 }}>COSTO TOTAL</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, marginBottom: 10 }}>
                  <span>Subtotal</span>
                  <span>S/ {total.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, marginBottom: 10 }}>
                  <span>Envío</span>
                  <span>S/ 3.99</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18, borderTop: '1px solid #e2e8f0', marginTop: 12, paddingTop: 12, color: 'var(--primary)' }}>
                  <span>Total</span>
                  <span>S/ {(total + 3.99).toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;