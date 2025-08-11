import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Filter, 
  MapPin, 
  CreditCard, 
  Truck, 
  CheckCircle, 
  X,
  Edit,
  Trash2,
  PlusCircle
} from 'lucide-react';

// Initial products with a complete structure
const initialProducts = [
  { 
    id: 1, 
    name: 'Audífonos económicos', 
    price: 15000, 
    category: 'Accesorios', 
    image: '/placeholder/headphones.jpg',
    stock: 50 
  },
  { 
    id: 2, 
    name: 'Cargador universal', 
    price: 25000, 
    category: 'Cargadores', 
    image: '/placeholder/charger.jpg',
    stock: 30 
  },
  { 
    id: 3, 
    name: 'Cable USB', 
    price: 10000, 
    category: 'Accesorios', 
    image: '/placeholder/usb-cable.jpg',
    stock: 40 
  },
  { 
    id: 4, 
    name: 'Adaptador eléctrico', 
    price: 12000, 
    category: 'Accesorios', 
    image: '/placeholder/adapter.jpg',
    stock: 25 
  },
  { 
    id: 5, 
    name: 'Pilas AA (paquete)', 
    price: 8000, 
    category: 'Baterías', 
    image: '/placeholder/batteries.jpg',
    stock: 60 
  },
  { 
    id: 6, 
    name: 'Lámpara LED portátil', 
    price: 20000, 
    category: 'Iluminación', 
    image: '/placeholder/lamp.jpg',
    stock: 20 
  },
];

const paymentMethods = [
  { id: 'cash', name: 'Efectivo', icon: CreditCard },
  { id: 'transfer', name: 'Transferencia', icon: MapPin },
  { id: 'digital', name: 'Pago digital', icon: Truck },
];

const CamisetasComponent = () => {
  // Shopping Cart States
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [showCart, setShowCart] = useState(false);

  // Shipping States
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    address: '',
    contact: '',
    paymentMethod: null,
  });
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Admin Mode States
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
    stock: ''
  });

  // Categories dynamically updated
  const categories = ['Todos', ...new Set(products.map(p => p.category))];

  useEffect(() => {
    const newTotal = cart.reduce((sum, item) => sum + item.price, 0);
    setTotal(newTotal);
  }, [cart]);

  // Cart Functions
  const addToCart = (product) => {
    if (product.stock > 0) {
      const updatedProducts = products.map(p => 
        p.id === product.id ? {...p, stock: p.stock - 1} : p
      );
      setProducts(updatedProducts);
      setFilteredProducts(updatedProducts);
      setCart([...cart, product]);
    } else {
      alert('No hay stock disponible');
    }
  };

  const removeFromCart = (productId) => {
    const productToRemove = cart.find(item => item.id === productId);
    const newCart = cart.filter(item => item.id !== productId);
    
    // Restore stock
    const updatedProducts = products.map(p => 
      p.id === productId ? {...p, stock: p.stock + 1} : p
    );
    
    setCart(newCart);
    setProducts(updatedProducts);
    setFilteredProducts(updatedProducts);
  };

  const filterProducts = (category) => {
    setActiveCategory(category);
    if (category === 'Todos') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p => p.category === category);
      setFilteredProducts(filtered);
    }
  };

  // Shipping Functions
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails({ ...shippingDetails, [name]: value });
  };

  const selectPaymentMethod = (method) => {
    setShippingDetails({ ...shippingDetails, paymentMethod: method });
  };

  const confirmOrder = () => {
    const { name, address, contact, paymentMethod } = shippingDetails;
    
    if (!name || !address || !contact || !paymentMethod) {
      alert('Por favor, completa todos los datos de envío y selecciona un método de pago.');
      return;
    }

    setOrderConfirmed(true);
  };

  // Admin Mode Functions
  const toggleAdminMode = () => {
    setIsAdminMode(!isAdminMode);
  };

  const startEditProduct = (product) => {
    setEditingProduct(product);
  };

  const saveProductChanges = () => {
    if (editingProduct) {
      const updatedProducts = products.map(p => 
        p.id === editingProduct.id ? editingProduct : p
      );
      setProducts(updatedProducts);
      setFilteredProducts(updatedProducts);
      setEditingProduct(null);
    }
  };

  const deleteProduct = (productId) => {
    const updatedProducts = products.filter(p => p.id !== productId);
    setProducts(updatedProducts);
    setFilteredProducts(updatedProducts);
  };

  const addNewProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      alert('Por favor, complete todos los campos requeridos');
      return;
    }

    const productToAdd = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price),
      stock: Number(newProduct.stock) || 0,
      image: newProduct.image || '/placeholder/default.jpg'
    };

    const updatedProducts = [...products, productToAdd];
    setProducts(updatedProducts);
    setFilteredProducts(updatedProducts);

    setNewProduct({
      name: '',
      price: '',
      category: '',
      image: '',
      stock: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Tienda de Tecnología</h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleAdminMode}
              className={`
                px-4 py-2 rounded-full 
                ${isAdminMode ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}
              `}
            >
              {isAdminMode ? 'Salir de Admin' : 'Modo Admin'}
            </button>
            <button 
              onClick={() => setShowCart(true)}
              className="relative p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Admin Mode Product Form */}
        {isAdminMode && (
          <div className="bg-white p-6 rounded-xl mb-8 shadow-md">
            <h2 className="text-2xl font-bold mb-4">
              {editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Nombre del producto"
                value={editingProduct ? editingProduct.name : newProduct.name}
                onChange={(e) => 
                  editingProduct
                    ? setEditingProduct({...editingProduct, name: e.target.value})
                    : setNewProduct({...newProduct, name: e.target.value})
                }
                className="p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Precio"
                value={editingProduct ? editingProduct.price : newProduct.price}
                onChange={(e) => 
                  editingProduct
                    ? setEditingProduct({...editingProduct, price: Number(e.target.value)})
                    : setNewProduct({...newProduct, price: e.target.value})
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="Categoría"
                value={editingProduct ? editingProduct.category : newProduct.category}
                onChange={(e) => 
                  editingProduct
                    ? setEditingProduct({...editingProduct, category: e.target.value})
                    : setNewProduct({...newProduct, category: e.target.value})
                }
                className="p-2 border rounded"
              />
              <input
                type="text"
                placeholder="URL de imagen (opcional)"
                value={editingProduct ? editingProduct.image : newProduct.image}
                onChange={(e) => 
                  editingProduct
                    ? setEditingProduct({...editingProduct, image: e.target.value})
                    : setNewProduct({...newProduct, image: e.target.value})
                }
                className="p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Stock"
                value={editingProduct ? editingProduct.stock : newProduct.stock}
                onChange={(e) => 
                  editingProduct
                    ? setEditingProduct({...editingProduct, stock: Number(e.target.value)})
                    : setNewProduct({...newProduct, stock: e.target.value})
                }
                className="p-2 border rounded"
              />
              {editingProduct ? (
                <button 
                  onClick={saveProductChanges}
                  className="bg-green-500 text-white p-2 rounded"
                >
                  Guardar Cambios
                </button>
              ) : (
                <button 
                  onClick={addNewProduct}
                  className="bg-blue-500 text-white p-2 rounded"
                >
                  Agregar Producto
                </button>
              )}
            </div>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex gap-4 mb-8 overflow-x-auto">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => filterProducts(category)}
              className={`
                px-4 py-2 rounded-full flex items-center gap-2 
                transition-all duration-300
                ${activeCategory === category 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-blue-50'
                }
              `}
            >
              <Filter className="h-4 w-4" />
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden relative"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-48 object-cover"
              />
              
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-bold">
                    ${product.price.toLocaleString()}
                  </span>
                  
                  {/* Admin Mode Buttons */}
                  {isAdminMode && (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => startEditProduct(product)}
                        className="text-blue-500 hover:bg-blue-50 p-1 rounded"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button 
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-500 hover:bg-red-50 p-1 rounded"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  )}

                  {/* Add to Cart Button */}
                  {!isAdminMode && (
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-green-500 text-white px-3 py-2 rounded-full hover:bg-green-600 transition-colors"
                      disabled={product.stock === 0}
                    >
                      {product.stock > 0 ? 'Añadir' : 'Sin stock'}
                    </button>
                  )}
                </div>
                {/* Show Stock in Admin Mode */}
                {isAdminMode && (
                  <div className="text-sm text-gray-500 mt-2">
                    Stock: {product.stock}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Side Cart */}
        {showCart && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setShowCart(false)} />
        )}
        <div className={`
          fixed top-0 right-0 w-96 h-full bg-white shadow-2xl 
          transform transition-transform duration-300 z-50
          ${showCart ? 'translate-x-0' : 'translate-x-full'}
        `}>
          <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Carrito</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <ShoppingCart className="h-16 w-16 mb-4" />
                <p>Tu carrito está vacío</p>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto">
                  {cart.map(item => (
                    <div 
                      key={item.id} 
                      className="flex justify-between items-center p-4 border-b"
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-gray-500">${item.price.toLocaleString()}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-full"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <div className="flex justify-between mb-4">
                    <span className="font-bold">Total</span>
                    <span className="font-bold">${total.toLocaleString()}</span>
                  </div>
                  <button 
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    onClick={() => {
                      setShowCart(false);
                      document.getElementById('shipping-section').scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Continuar compra
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Shipping Section */}
        <div id="shipping-section" className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Detalles de envío</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Nombre completo"
                value={shippingDetails.name}
                onChange={handleInputChange}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Dirección de envío"
                value={shippingDetails.address}
                onChange={handleInputChange}
                className="w-full p-3 border rounded-lg"
                required
              />
              <input
                type="text"
                name="contact"
                placeholder="Número de contacto"
                value={shippingDetails.contact}
                onChange={handleInputChange}
                className="w-full p-3 border rounded-lg"
                required
              />
            </div>

            <div>
              <h3 className="font-semibold mb-4">Selecciona método de pago</h3>
              <div className="grid grid-cols-1 gap-4">
                {paymentMethods.map(method => (
                  <button
                    key={method.id}
                    onClick={() => selectPaymentMethod(method)}
                    className={`
                      flex items-center gap-4 p-4 border rounded-lg
                      transition-all duration-300
                      ${shippingDetails.paymentMethod?.id === method.id 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    <method.icon className="h-6 w-6" />
                    {method.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={confirmOrder}
            className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors"
            disabled={cart.length === 0}
          >
            Confirmar pedido
          </button>
        </div>

        {/* Order Confirmation Modal */}
        {orderConfirmed && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl text-center max-w-md">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Pedido confirmado</h2>
              <p>Gracias, {shippingDetails.name}. Tu pedido será enviado a:</p>
              <p className="font-semibold">{shippingDetails.address}</p>
              <p>Nos contactaremos al {shippingDetails.contact}.</p>
              <button 
                onClick={() => {
                  setOrderConfirmed(false);
                  setCart([]);
                  setShippingDetails({
                    name: '',
                    address: '',
                    contact: '',
                    paymentMethod: null,
                  });
                }}
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CamisetasComponent;