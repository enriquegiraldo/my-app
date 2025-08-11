import React, { useState, useRef, useCallback } from 'react';
import { Stage, Layer, Image, Text, Transformer } from 'react-konva';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Upload, 
  Type, 
  Palette, 
  Layers, 
  RotateCcw, 
  RotateCw, 
  Trash2, 
  Save, 
  Share2 
} from 'lucide-react';

// Main Mug Design Tool Component
const MugDesignTool = () => {
  // State Management
  const [elements, setElements] = useState([]);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [mugType, setMugType] = useState('standard');
  const [mugColor, setMugColor] = useState('#ffffff');
  
  // Canvas and Stage References
  const stageRef = useRef(null);
  const transformerRef = useRef(null);

  // Image Upload Handler
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new window.Image();
      img.src = e.target.result;
      img.onload = () => {
        const newImage = {
          id: `image-${Date.now()}`,
          type: 'image',
          image: img,
          x: 100,
          y: 100,
          width: 200,
          height: 200,
          rotation: 0
        };
        setElements([...elements, newImage]);
      };
    };

    reader.readAsDataURL(file);
  };

  // Text Addition Handler
  const addTextElement = () => {
    const newText = {
      id: `text-${Date.now()}`,
      type: 'text',
      text: 'Nuevo Texto',
      x: 150,
      y: 150,
      fontSize: 24,
      fontFamily: 'Arial',
      fill: 'black',
      rotation: 0
    };
    setElements([...elements, newText]);
  };

  // Element Selection Handler
  const handleElementSelect = (id) => {
    setSelectedElementId(id);
    
    const stage = stageRef.current;
    const transformer = transformerRef.current;
    const selectedNode = stage.findOne(`#${id}`);
    
    if (selectedNode) {
      transformer.nodes([selectedNode]);
      transformer.getLayer().batchDraw();
    }
  };

  // Element Transformation Handler
  const handleElementTransform = (id, newProps) => {
    setElements(elements.map(elem => 
      elem.id === id ? { ...elem, ...newProps } : elem
    ));
  };

  // Delete Selected Element
  const deleteSelectedElement = () => {
    setElements(elements.filter(elem => elem.id !== selectedElementId));
    setSelectedElementId(null);
  };

  // Design Export Handler
  const exportDesign = () => {
    const stage = stageRef.current;
    const dataURL = stage.toDataURL();
    const link = document.createElement('a');
    link.download = 'mug-design.png';
    link.href = dataURL;
    link.click();
  };

  return (
    <div className="flex h-screen">
      {/* Design Canvas Area */}
      <div className="w-2/3 bg-gray-100 flex items-center justify-center">
        <Stage 
          width={600} 
          height={800} 
          ref={stageRef}
          className="border-2 border-gray-300"
        >
          <Layer>
            {/* Mug Base Rendering */}
            <Image 
              src={`/mug-templates/${mugType}.png`} 
              width={500} 
              height={700} 
              x={50} 
              y={50} 
            />

            {/* Design Elements */}
            {elements.map((elem, index) => (
              elem.type === 'image' ? (
                <Image 
                  key={elem.id}
                  id={elem.id}
                  image={elem.image}
                  x={elem.x}
                  y={elem.y}
                  width={elem.width}
                  height={elem.height}
                  rotation={elem.rotation}
                  draggable
                  onClick={() => handleElementSelect(elem.id)}
                />
              ) : (
                <Text 
                  key={elem.id}
                  id={elem.id}
                  text={elem.text}
                  x={elem.x}
                  y={elem.y}
                  fontSize={elem.fontSize}
                  fontFamily={elem.fontFamily}
                  fill={elem.fill}
                  rotation={elem.rotation}
                  draggable
                  onClick={() => handleElementSelect(elem.id)}
                />
              )
            ))}

            {/* Transformer for Selected Elements */}
            <Transformer 
              ref={transformerRef}
              boundBoxFunc={(oldBox, newBox) => {
                // Limit resize
                if (newBox.width < 5 || newBox.height < 5) {
                  return oldBox;
                }
                return newBox;
              }}
            />
          </Layer>
        </Stage>
      </div>

      {/* Sidebar Controls */}
      <div className="w-1/3 p-4 bg-white shadow-md overflow-y-auto">
        <Tabs defaultValue="design">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="design">Diseño</TabsTrigger>
            <TabsTrigger value="customize">Personalizar</TabsTrigger>
            <TabsTrigger value="export">Exportar</TabsTrigger>
          </TabsList>

          {/* Design Tab */}
          <TabsContent value="design">
            <div className="space-y-4">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={addTextElement}
              >
                <Type className="mr-2" /> Añadir Texto
              </Button>

              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload}
                className="hidden" 
                id="image-upload"
              />
              <label htmlFor="image-upload" className="w-full">
                <Button variant="outline" className="w-full">
                  <Upload className="mr-2" /> Subir Imagen
                </Button>
              </label>
            </div>
          </TabsContent>

          {/* Customize Tab */}
          <TabsContent value="customize">
            <div className="space-y-4">
              <div>
                <label>Tipo de Pocillo</label>
                <select 
                  value={mugType}
                  onChange={(e) => setMugType(e.target.value)}
                  className="w-full border p-2"
                >
                  <option value="standard">Estándar</option>
                  <option value="tall">Alto</option>
                  <option value="colored">Color</option>
                </select>
              </div>

              <div>
                <label>Color de Pocillo</label>
                <input 
                  type="color" 
                  value={mugColor}
                  onChange={(e) => setMugColor(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export">
            <div className="space-y-4">
              <Button 
                className="w-full" 
                onClick={exportDesign}
              >
                <Save className="mr-2" /> Guardar Diseño
              </Button>
              <Button 
                variant="secondary" 
                className="w-full"
              >
                <Share2 className="mr-2" /> Compartir Diseño
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Element Management */}
        {selectedElementId && (
          <div className="mt-4 border-t pt-4">
            <div className="flex justify-between">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {/* Rotate Left */}}
              >
                <RotateCcw />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => {/* Rotate Right */}}
              >
                <RotateCw />
              </Button>
              <Button 
                variant="destructive" 
                size="icon"
                onClick={deleteSelectedElement}
              >
                <Trash2 />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MugDesignTool;