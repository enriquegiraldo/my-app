import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  Download, 
  Calculate 
} from 'lucide-react';

// Mock data - replace with your actual pricing data
const INITIAL_PRICING_DATA = [
  {
    id: 1,
    cupType: 'Clásico',
    sublimationTechnique: 'Transferencia',
    minVolume: 50,
    maxVolume: 200,
    basePrice: 5.50,
    discounts: [
      { minQuantity: 50, discountPercentage: 0 },
      { minQuantity: 100, discountPercentage: 5 },
      { minQuantity: 200, discountPercentage: 10 }
    ],
    additionalCosts: {
      complexDesign: 1.50,
      specialMaterial: 2.00
    }
  },
  {
    id: 2,
    cupType: 'Premium',
    sublimationTechnique: 'Directo',
    minVolume: 30,
    maxVolume: 150,
    basePrice: 7.80,
    discounts: [
      { minQuantity: 30, discountPercentage: 0 },
      { minQuantity: 80, discountPercentage: 7 },
      { minQuantity: 150, discountPercentage: 12 }
    ],
    additionalCosts: {
      complexDesign: 2.00,
      specialMaterial: 2.50
    }
  }
];

const PriceList = () => {
  // State management
  const [quantity, setQuantity] = useState(50);
  const [cupType, setCupType] = useState('');
  const [sublimationTechnique, setSublimationTechnique] = useState('');
  const [additionalOptions, setAdditionalOptions] = useState({
    complexDesign: false,
    specialMaterial: false
  });

  // Filtered and calculated pricing
  const filteredPrices = useMemo(() => {
    return INITIAL_PRICING_DATA.filter(item => 
      (!cupType || item.cupType === cupType) &&
      (!sublimationTechnique || item.sublimationTechnique === sublimationTechnique) &&
      (quantity >= item.minVolume && quantity <= item.maxVolume)
    );
  }, [cupType, sublimationTechnique, quantity]);

  // Price calculation
  const calculatePrice = (priceItem) => {
    let baseTotal = priceItem.basePrice * quantity;
    
    // Apply volume discount
    const applicableDiscount = priceItem.discounts
      .filter(d => quantity >= d.minQuantity)
      .reduce((max, current) => 
        current.discountPercentage > max.discountPercentage ? current : max, 
        { discountPercentage: 0 }
      );
    
    baseTotal *= (1 - applicableDiscount.discountPercentage / 100);

    // Add additional costs
    if (additionalOptions.complexDesign) {
      baseTotal += priceItem.additionalCosts.complexDesign * quantity;
    }
    if (additionalOptions.specialMaterial) {
      baseTotal += priceItem.additionalCosts.specialMaterial * quantity;
    }

    return baseTotal;
  };

  // Export quotation (mock implementation)
  const exportQuotation = () => {
    const quotationData = filteredPrices.map(item => ({
      cupType: item.cupType,
      technique: item.sublimationTechnique,
      quantity,
      totalPrice: calculatePrice(item),
      additionalOptions
    }));

    // In a real app, this would use a library like papaparse to generate CSV
    console.log('Quotation Data:', quotationData);
    alert('Quotación exportada (ver consola)');
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Catálogo de Precios de Pocillos 💰
        </h1>

        {/* Filters */}
        <div className="mb-6 grid md:grid-cols-3 gap-4">
          <div>
            <label className="block mb-2">Cantidad</label>
            <input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Math.max(0, Number(e.target.value)))}
              className="w-full p-2 border rounded"
              min="0"
            />
          </div>
          <div>
            <label className="block mb-2">Tipo de Pocillo</label>
            <select 
              value={cupType} 
              onChange={(e) => setCupType(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="">Todos los Tipos</option>
              {[...new Set(INITIAL_PRICING_DATA.map(item => item.cupType))].map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-2">Técnica de Sublimación</label>
            <select 
              value={sublimationTechnique} 
              onChange={(e) => setSublimationTechnique(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="">Todas las Técnicas</option>
              {[...new Set(INITIAL_PRICING_DATA.map(item => item.sublimationTechnique))].map(technique => (
                <option key={technique} value={technique}>{technique}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Additional Options */}
        <div className="mb-6 grid md:grid-cols-2 gap-4">
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="complexDesign"
              checked={additionalOptions.complexDesign}
              onChange={(e) => setAdditionalOptions(prev => ({
                ...prev, 
                complexDesign: e.target.checked
              }))}
              className="mr-2"
            />
            <label htmlFor="complexDesign">Diseño Complejo (+$1.50/u)</label>
          </div>
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="specialMaterial"
              checked={additionalOptions.specialMaterial}
              onChange={(e) => setAdditionalOptions(prev => ({
                ...prev, 
                specialMaterial: e.target.checked
              }))}
              className="mr-2"
            />
            <label htmlFor="specialMaterial">Material Especial (+$2.00/u)</label>
          </div>
        </div>

        {/* Price Results */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredPrices.map((priceItem) => (
            <div 
              key={priceItem.id} 
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <h2 className="text-xl font-semibold mb-4">
                {priceItem.cupType} - {priceItem.sublimationTechnique}
              </h2>
              <div className="space-y-2">
                <p>Volumen: {priceItem.minVolume} - {priceItem.maxVolume} unidades</p>
                <p>Precio Base: ${priceItem.basePrice.toFixed(2)} por unidad</p>
                <div className="font-bold text-lg mt-4">
                  Precio Total: ${calculatePrice(priceItem).toFixed(2)}
                </div>
                <div className="text-sm text-gray-600">
                  Descuentos:
                  <ul className="list-disc pl-5">
                    {priceItem.discounts.map((discount, index) => (
                      <li key={index}>
                        {discount.minQuantity}+ unidades: {discount.discountPercentage}% de descuento
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex justify-center space-x-4">
          <button 
            onClick={exportQuotation}
            className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            <Download className="mr-2" /> Exportar Cotización
          </button>
        </div>
      </div>
    </div>
  );
};

export default PriceList;