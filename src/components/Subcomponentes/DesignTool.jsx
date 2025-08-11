import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { 
  UploadIcon, 
  MoveIcon, 
  TextIcon, 
  LayersIcon, 
  TrashIcon, 
  SaveIcon 
} from 'lucide-react';

// Simulación de camisetas disponibles
const SHIRT_TEMPLATES = [
  { id: 1, color: 'white', name: 'Camiseta Clásica Blanca', price: 10 },
  { id: 2, color: 'black', name: 'Camiseta Clásica Negra', price: 12 },
  { id: 3, color: 'gray', name: 'Camiseta Clásica Gris', price: 11 },
];

const PRINT_TECHNIQUES = [
  { id: 1, name: 'Serigrafía', priceMultiplier: 1 },
  { id: 2, name: 'Sublimación', priceMultiplier: 1.2 },
  { id: 3, name: 'Vinilo Textil', priceMultiplier: 1.5 },
];

const DesignTool = ({ userDesigns, setUserDesigns, setProfessionalReview }) => {
  const [selectedShirt, setSelectedShirt] = useState(null);
  const [printTechnique, setPrintTechnique] = useState(null);
  const [designElements, setDesignElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleImageUpload = (event) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage = {
          id: Date.now(),
          type: 'image',
          src: e.target.result,
          x: 100,
          y: 100,
          width: 200,
          height: 200,
          rotation: 0
        };
        setDesignElements([...designElements, newImage]);
      };
      reader.readAsDataURL(file);
    }
  };

  const addTextElement = () => {
    const newText = {
      id: Date.now(),
      type: 'text',
      content: 'Texto personalizado',
      x: 150,
      y: 150,
      fontSize: 24,
      color: 'black',
      rotation: 0
    };
    setDesignElements([...designElements, newText]);
  };

  const saveDesign = () => {
    if (!selectedShirt || !printTechnique) {
      alert('Por favor selecciona una camiseta y técnica de impresión');
      return;
    }

    const newDesign = {
      id: Date.now(),
      shirt: selectedShirt,
      technique: printTechnique,
      elements: designElements,
      price: calculateDesignPrice()
    };

    setUserDesigns([...userDesigns, newDesign]);
    alert('¡Diseño guardado con éxito!');
  };

  const requestProfessionalReview = () => {
    if (designElements.length === 0) {
      alert('Por favor añade algunos elementos al diseño');
      return;
    }

    setProfessionalReview({
      elements: designElements,
      shirt: selectedShirt,
      technique: printTechnique
    });
  };

  const calculateDesignPrice = () => {
    if (!selectedShirt || !printTechnique) return 0;
    const basePrice = selectedShirt.price;
    const techniqueMultiplier = printTechnique.priceMultiplier;
    const elementCount = designElements.length;
    
    return Math.round(basePrice * techniqueMultiplier * (1 + elementCount * 0.1));
  };

  return (
    <div className="flex space-x-4">
      {/* Panel Izquierdo: Configuración */}
      <Card className="w-1/3">
        <CardHeader>
          <CardTitle>Personaliza tu Camiseta</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <h3 className="font-bold mb-2">Selecciona Camiseta</h3>
            {SHIRT_TEMPLATES.map((shirt) => (
              <Button
                key={shirt.id}
                variant={selectedShirt?.id === shirt.id ? 'default' : 'outline'}
                className="mr-2 mb-2"
                onClick={() => setSelectedShirt(shirt)}
              >
                {shirt.name}
              </Button>
            ))}
          </div>

          <div className="mt-4">
            <h3 className="font-bold mb-2">Técnica de Impresión</h3>
            {PRINT_TECHNIQUES.map((technique) => (
              <Button
                key={technique.id}
                variant={printTechnique?.id === technique.id ? 'default' : 'outline'}
                className="mr-2 mb-2"
                onClick={() => setPrintTechnique(technique)}
              >
                {technique.name}
              </Button>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            <Button 
              onClick={triggerFileInput} 
              className="w-full"
            >
              <UploadIcon className="mr-2" /> Subir Imagen
            </Button>
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef}
              className="hidden" 
              onChange={handleImageUpload}
            />
            
            <Button 
              onClick={addTextElement} 
              className="w-full"
            >
              <TextIcon className="mr-2" /> Añadir Texto
            </Button>
          </div>

          <div className="mt-4">
            <h4 className="font-bold">Precio Estimado:</h4>
            <p className="text-xl font-semibold">
              ${calculateDesignPrice()} COP
            </p>
          </div>

          <div className="mt-4 space-x-2">
            <Button 
              onClick={saveDesign}
              disabled={!selectedShirt || !printTechnique}
            >
              <SaveIcon className="mr-2" /> Guardar Diseño
            </Button>
            <Button 
              variant="secondary"
              onClick={requestProfessionalReview}
              disabled={designElements.length === 0}
            >
              Revisar con Diseñador
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Panel Derecho: Vista Previa */}
      <Card className="w-2/3">
        <CardHeader>
          <CardTitle>Vista Previa de Diseño</CardTitle>
        </CardHeader>
        <CardContent className="relative h-[600px] bg-gray-100">
          {/* Simulación de camiseta */}
          {selectedShirt && (
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-96"
              style={{ 
                backgroundColor: selectedShirt.color, 
                border: '2px solid black' 
              }}
            >
              {/* Espacio para elementos de diseño */}
              {designElements.map((element, index) => (
                <div 
                  key={element.id}
                  className="absolute cursor-move"
                  style={{
                    left: `${element.x}px`,
                    top: `${element.y}px`,
                    transform: `rotate(${element.rotation}deg)`
                  }}
                >
                  {element.type === 'image' && (
                    <img 
                      src={element.src} 
                      alt="Design Element" 
                      style={{ 
                        width: `${element.width}px`, 
                        height: `${element.height}px` 
                      }}
                    />
                  )}
                  {element.type === 'text' && (
                    <span 
                      style={{
                        fontSize: `${element.fontSize}px`,
                        color: element.color
                      }}
                    >
                      {element.content}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DesignTool;