import React, { useState, useEffect } from 'react';
import { Plus, Minus, ShoppingCart, Gift, Package, MessageSquare, X } from 'lucide-react';

const products = [
  { id: 1, name: 'Galletas Premium', price: 5000, category: 'Snacks', image: '/api/placeholder/100/100' },
  { id: 2, name: 'Chocolates Finos', price: 8000, category: 'Dulces', image: '/api/placeholder/100/100' },
  { id: 3, name: 'Frutas secas Mix', price: 10000, category: 'Snacks', image: '/api/placeholder/100/100' },
  { id: 4, name: 'Vino Tinto', price: 25000, category: 'Bebidas', image: '/api/placeholder/100/100' },
  { id: 5, name: 'Café Gourmet', price: 15000, category: 'Bebidas', image: '/api/placeholder/100/100' },
  { id: 6, name: 'Nueces Premium', price: 12000, category: 'Snacks', image: '/api/placeholder/100/100' }
];

const bases = [
  { id: 'woven', name: 'Canasto tejido', price: 12000, image: '/api/placeholder/150/150' },
  { id: 'wooden', name: 'Caja de madera', price: 15000, image: '/api/placeholder/150/150' },
  { id: 'decorative', name: 'Caja decorativa', price: 18000, image: '/api/placeholder/150/150' }
];

const wrappings = [
  { id: 'cellophane', name: 'Papel celofán', price: 2000, color: 'bg-blue-100' },
  { id: 'kraft', name: 'Papel kraft', price: 1500, color: 'bg-amber-100' },
  { id: 'fabric', name: 'Tela decorativa', price: 3000, color: 'bg-purple-100' }
];

const AnchetasStore = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedBase, setSelectedBase] = useState(null);
  const [selectedWrapping, setSelectedWrapping] = useState(null);
  const [customMessage, setCustomMessage] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [showCart, setShowCart] = useState(false);

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const calculateTotalPrice = () => {
    const productsTotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
    const basePrice = selectedBase?.price || 0;
    const wrappingPrice = selectedWrapping?.price || 0;
    setTotalPrice(productsTotal + basePrice + wrappingPrice);
  };

  useEffect(() => {
    calculateTotalPrice();
  }, [selectedProducts, selectedBase, selectedWrapping]);

  const addProduct = (product) => {
    setSelectedProducts([...selectedProducts, product]);
  };

  const removeProduct = (productId) => {
    setSelectedProducts(selectedProducts.filter((p, index) => index !== productId));
  };

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const CartSidebar = () => (
    <div className={`fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-xl transform ${showCart ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
      <div className="h-full flex flex-col p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Tu Ancheta</h2>
          <button onClick={() => setShowCart(false)} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {selectedProducts.length > 0 ? (
            <div className="space-y-4">
              {selectedProducts.map((product, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-12 h-12 rounded-md object-cover"/>
                    <span>{product.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-600">${product.price.toLocaleString()}</span>
                    <button onClick={() => removeProduct(index)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>Tu ancheta está vacía</p>
            </div>
          )}
          
          {selectedBase && (
            <div className="mt-6">
              <h3 className="font-medium mb-2">Base seleccionada:</h3>
              <div className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                <span>{selectedBase.name}</span>
                <span>${selectedBase.price.toLocaleString()}</span>
              </div>
            </div>
          )}
          
          {selectedWrapping && (
            <div className="mt-4">
              <h3 className="font-medium mb-2">Envoltura seleccionada:</h3>
              <div className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
                <span>{selectedWrapping.name}</span>
                <span>${selectedWrapping.price.toLocaleString()}</span>
              </div>
            </div>
          )}
          
          {customMessage && (
            <div className="mt-4">
              <h3 className="font-medium mb-2">Mensaje personalizado:</h3>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">{customMessage}</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-6 pt-6 border-t">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xl font-bold">Total</span>
            <span className="text-xl font-bold">${totalPrice.toLocaleString()}</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Proceder al pago
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Diseña tu Ancheta</h1>
          <button 
            onClick={() => setShowCart(true)}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full"
          >
            <ShoppingCart className="h-6 w-6" />
            {selectedProducts.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {selectedProducts.length}
              </span>
            )}
          </button>
        </div>

        {/* Categorías */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                activeCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Productos */}
          <div className="md:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900">{product.name}</h3>
                    <p className="text-gray-500 text-sm mb-4">{product.category}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">${product.price.toLocaleString()}</span>
                      <button
                        onClick={() => addProduct(product)}
                        className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Personalización */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-4">Personalización</h2>
              
              {/* Base */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Selecciona la base</h3>
                <div className="grid grid-cols-1 gap-3">
                  {bases.map(base => (
                    <button
                      key={base.id}
                      onClick={() => setSelectedBase(base)}
                      className={`p-3 rounded-lg border ${
                        selectedBase?.id === base.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-600'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={base.image} alt={base.name} className="w-16 h-16 rounded-lg object-cover"/>
                        <div className="text-left">
                          <p className="font-medium">{base.name}</p>
                          <p className="text-sm text-gray-600">${base.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Envoltura */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Selecciona la envoltura</h3>
                <div className="grid grid-cols-1 gap-3">
                  {wrappings.map(wrapping => (
                    <button
                      key={wrapping.id}
                      onClick={() => setSelectedWrapping(wrapping)}
                      className={`p-3 rounded-lg border ${
                        selectedWrapping?.id === wrapping.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-600'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-16 h-16 rounded-lg ${wrapping.color}`}></div>
                        <div className="text-left">
                          <p className="font-medium">{wrapping.name}</p>
                          <p className="text-sm text-gray-600">${wrapping.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mensaje */}
              <div>
                <h3 className="font-medium mb-3">Mensaje personalizado</h3>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Escribe tu mensaje aquí..."
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <CartSidebar />
      
      {/* Overlay para el carrito */}
      {showCart && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setShowCart(false)}
        />
      )}
    </div>
  );
};

export default AnchetasStore;