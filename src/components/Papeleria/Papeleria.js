import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Filter, 
  Edit, 
  CheckCircle, 
  Truck, 
  Lock, 
  Unlock 
} from 'lucide-react';

// Paleta de colores moderna
const COLOR_PALETTE = {
  primary: '#3B82F6',     // Azul
  secondary: '#10B981',   // Verde
  background: '#F3F4F6',
  text: {
    dark: '#1F2937',
    light: '#6B7280'
  }
};

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Cuaderno universitario', price: 5000, category: 'Útiles escolares', stock: 50 },
  { id: 2, name: 'Bolígrafo negro', price: 1500, category: 'Útiles escolares', stock: 100 },
  { id: 3, name: 'Hojas tamaño carta (paquete)', price: 8000, category: 'Papelería general', stock: 30 },
  { id: 4, name: 'Post-it adhesivos', price: 4500, category: 'Papelería general', stock: 75 },
  { id: 5, name: 'Impresión a color (por hoja)', price: 1000, category: 'Servicios de impresión', stock: 200 },
  { id: 6, name: 'Encuadernación en espiral', price: 7000, category: 'Servicios de impresión', stock: 25 },
  { id: 7, name: 'Grapadora pequeña', price: 12000, category: 'Artículos de oficina', stock: 15 },
  { id: 8, name: 'Organizador de escritorio', price: 25000, category: 'Artículos de oficina', stock: 10 },
];

const DELIVERY_OPTIONS = [
  { id: 'standard', name: 'Envío estándar', price: 5000, time: '3-5 días' },
  { id: 'express', name: 'Envío express', price: 10000, time: '1-2 días' },
];

const StationeryStore = () => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    address: '',
    contact: '',
    deliveryOption: null
  });
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Categorías dinámicas
  const categories = ['Todos', ...new Set(INITIAL_PRODUCTS.map(p => p.category))];

  // Actualizar total del carrito
  useEffect(() => {
    const newTotal = cart.reduce((sum, item) => sum + item.price, 0);
    setTotal(newTotal);
  }, [cart]);

  // Filtrar productos por categoría
  const filteredProducts = activeCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  // Agregar producto al carrito
  const addToCart = (product) => {
    if (product.stock > 0) {
      setCart([...cart, product]);
      // Reducir stock
      setProducts(products.map(p => 
        p.id === product.id 
          ? { ...p, stock: p.stock - 1 } 
          : p
      ));
    } else {
      alert('Producto sin stock disponible');
    }
  };

  // Actualizar precio en modo administrador
  const updatePrice = (id, newPrice) => {
    setProducts(
      products.map((product) =>
        product.id === id 
          ? { ...product, price: parseFloat(newPrice) } 
          : product
      )
    );
  };

  // Manejar cambios en formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails({ 
      ...shippingDetails, 
      [name]: value 
    });
  };

  // Seleccionar opción de envío
  const selectDeliveryOption = (option) => {
    setShippingDetails({ 
      ...shippingDetails, 
      deliveryOption: option 
    });
  };

  // Confirmar pedido
  const confirmOrder = () => {
    const { name, address, contact, deliveryOption } = shippingDetails;
    
    if (!name || !address || !contact || !deliveryOption) {
      alert('Por favor, completa todos los datos de envío y selecciona una opción de entrega.');
      return;
    }

    setOrderConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 font-['Inter']">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <header className="flex justify-between items-center mb-12 
          bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent 
              bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Papelería Online
            </h1>
            <p className="text-gray-500 mt-2">
              Tus útiles al alcance de un clic
            </p>
          </div>
          
          {/* Toggle de modo administrador */}
          <div className="flex items-center">
            <button 
              onClick={() => setIsAdmin(!isAdmin)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-full 
                transition-all duration-300
                ${isAdmin 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-200 text-gray-700'
                }
              `}
            >
              {isAdmin ? <Unlock className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
              {isAdmin ? 'Modo Admin' : 'Admin'}
            </button>
          </div>
        </header>

        {/* Filtros de categoría */}
        <div className="flex gap-4 mb-10 overflow-x-auto 
          bg-white/60 backdrop-blur-md rounded-2xl p-4 shadow-md">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`
                px-6 py-3 rounded-full flex items-center gap-3 
                transition-all duration-300 ease-in-out
                text-sm font-bold tracking-wide
                transform hover:scale-105
                ${activeCategory === category 
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg' 
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }
              `}
            >
              <Filter className="h-5 w-5 opacity-70" />
              {category}
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              className="bg-white rounded-3xl overflow-hidden 
                shadow-xl hover:shadow-2xl transition-all duration-300 
                transform hover:-translate-y-4 hover:scale-105"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-emerald-600 font-bold text-2xl">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-semibold
                    ${product.stock > 10 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                    }
                  `}>
                    Stock: {product.stock}
                  </span>
                </div>
                {isAdmin ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue={product.price}
                      onChange={(e) => updatePrice(product.id, e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                    <Edit className="h-5 w-5 text-gray-500" />
                  </div>
                ) : (
                  <button 
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`
                      w-full py-3 rounded-full 
                      transition-all duration-300
                      ${product.stock > 0
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }
                    `}
                  >
                    {product.stock > 0 ? 'Añadir al Carrito' : 'Sin Stock'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Sección de envío y carrito */}
        <div className="mt-16 grid md:grid-cols-2 gap-10">
          {/* Carrito */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Carrito de Compras
            </h2>
            {cart.length === 0 ? (
              <p className="text-gray-500">El carrito está vacío</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center py-4 border-b"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-gray-500">${item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
                <div className="mt-6 flex justify-between">
                  <span className="font-bold text-xl">Total</span>
                  <span className="font-bold text-2xl text-blue-600">
                    ${total.toLocaleString()}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Detalles de envío */}
          <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              Detalles de Envío
            </h2>
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Nombre completo"
                value={shippingDetails.name}
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-blue-200 rounded-lg"
              />
              <input
                type="text"
                name="address"
                placeholder="Dirección de envío"
                value={shippingDetails.address}
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-blue-200 rounded-lg"
              />
              <input
                type="text"
                name="contact"
                placeholder="Número de contacto"
                value={shippingDetails.contact}
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-blue-200 rounded-lg"
              />
              
              <div>
                <h3 className="font-semibold mb-4">Opciones de Envío</h3>
                {DELIVERY_OPTIONS.map(option => (
                  <button
                    key={option.id}
                    onClick={() => selectDeliveryOption(option)}
                    className={`
                      w-full p-4 mb-4 rounded-lg text-left
                      transition-all duration-300
                      ${shippingDetails.deliveryOption?.id === option.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-blue-50'
                      }
                    `}
                  >
                    <div className="flex justify-between">
                      <span>{option.name}</span>
                      <span>${option.price.toLocaleString()} - {option.time}</span>
                    </div>
                  </button>
                ))}
              </div>

              <button 
                onClick={confirmOrder}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 
                  text-white rounded-lg hover:from-emerald-600 
                  hover:to-green-500 transition-all"
              >
                Confirmar Pedido
              </button>
            </div>
          </div>
        </div>

        {/* Modal de confirmación */}
        {orderConfirmed && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm 
            z-50 flex items-center justify-center">
            <div className="bg-white rounded-3xl p-12 text-center max-w-xl">
              <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4 text-green-600">
                ¡Pedido Confirmado!
              </h2>
              <p>Gracias, {shippingDetails.name}</p>
              <p className="font-semibold mb-2">
                Envío a: {shippingDetails.address}
              </p>
              <p>
                Método de envío: {shippingDetails.deliveryOption.name}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StationeryStore;