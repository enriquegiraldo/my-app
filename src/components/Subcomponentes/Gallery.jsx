import React, { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { ImageIcon, FilterIcon } from 'lucide-react';

// Datos de ejemplo (en producción, vendrían de backend)
const DESIGN_CATEGORIES = ['Todos', 'Música', 'Deportes', 'Tecnología', 'Arte'];
const SAMPLE_DESIGNS = [
  { 
    id: 1, 
    title: 'Rock Band', 
    category: 'Música', 
    thumbnail: '/designs/rock-band.jpg',
    fullImage: '/designs/rock-band-full.jpg'
  },
  {
    id: 2,
    title: 'Guitarrista Abstracto',
    category: 'Música',
    thumbnail: '/designs/abstract-guitarist.jpg',
    fullImage: '/designs/abstract-guitarist-full.jpg'
  },
  {
    id: 3,
    title: 'Futbolista en Acción',
    category: 'Deportes',
    thumbnail: '/designs/soccer-player.jpg',
    fullImage: '/designs/soccer-player-full.jpg'
  },
  {
    id: 4,
    title: 'Baloncesto Urbano',
    category: 'Deportes',
    thumbnail: '/designs/basketball-street.jpg',
    fullImage: '/designs/basketball-street-full.jpg'
  },
  {
    id: 5,
    title: 'Circuitos Tecnológicos',
    category: 'Tecnología',
    thumbnail: '/designs/tech-circuits.jpg',
    fullImage: '/designs/tech-circuits-full.jpg'
  },
  {
    id: 6,
    title: 'Inteligencia Artificial',
    category: 'Tecnología',
    thumbnail: '/designs/ai-brain.jpg',
    fullImage: '/designs/ai-brain-full.jpg'
  },
  {
    id: 7,
    title: 'Pintura Abstracta',
    category: 'Arte',
    thumbnail: '/designs/abstract-painting.jpg',
    fullImage: '/designs/abstract-painting-full.jpg'
  },
  {
    id: 8,
    title: 'Retrato Cubista',
    category: 'Arte',
    thumbnail: '/designs/cubist-portrait.jpg',
    fullImage: '/designs/cubist-portrait-full.jpg'
  },
  {
    id: 9,
    title: 'Jazz Night',
    category: 'Música',
    thumbnail: '/designs/jazz-night.jpg',
    fullImage: '/designs/jazz-night-full.jpg'
  },
  {
    id: 10,
    title: 'Ciclismo de Montaña',
    category: 'Deportes',
    thumbnail: '/designs/mountain-biking.jpg',
    fullImage: '/designs/mountain-biking-full.jpg'
  },
  {
    id: 11,
    title: 'Robotics Evolution',
    category: 'Tecnología',
    thumbnail: '/designs/robotics-evolution.jpg',
    fullImage: '/designs/robotics-evolution-full.jpg'
  },
  {
    id: 12,
    title: 'Grafiti Urbano',
    category: 'Arte',
    thumbnail: '/designs/urban-graffiti.jpg',
    fullImage: '/designs/urban-graffiti-full.jpg'
  },
  {
    id: 12,
    title: 'Grafiti Urbano',
    category: 'Arte',
    thumbnail: 'https://scontent.faep14-1.fna.fbcdn.net/v/t1.6435-9/123456789_imagen.jpg',
    fullImage: 'https://scontent.faep14-1.fna.fbcdn.net/v/t1.6435-9/123456789_imagen_full.jpg'
  }
  // Más diseños...
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedDesign, setSelectedDesign] = useState(null);

  const filteredDesigns = selectedCategory === 'Todos' 
    ? SAMPLE_DESIGNS 
    : SAMPLE_DESIGNS.filter(design => design.category === selectedCategory);

  return (
    <div className="gallery-container">
      <div className="category-filter flex space-x-2 mb-4">
        {DESIGN_CATEGORIES.map(category => (
          <Button 
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category)}
            className="flex items-center"
          >
            <FilterIcon className="mr-2 h-4 w-4" />
            {category}
          </Button>
        ))}
      </div>

      <div className="designs-grid grid grid-cols-4 gap-4">
        {filteredDesigns.map(design => (
          <Card 
            key={design.id} 
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedDesign(design)}
          >
            <img 
              src={design.thumbnail} 
              alt={design.title} 
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <div className="p-3">
              <h3 className="font-bold">{design.title}</h3>
              <p className="text-sm text-gray-500">{design.category}</p>
            </div>
          </Card>
        ))}
      </div>

      {selectedDesign && (
        <div className="design-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <Card className="w-3/4 max-w-4xl">
            <div className="flex">
              <div className="w-2/3">
                <img 
                  src={selectedDesign.fullImage} 
                  alt={selectedDesign.title} 
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="w-1/3 p-4">
                <h2 className="text-2xl font-bold mb-4">{selectedDesign.title}</h2>
                <p className="mb-4">Categoría: {selectedDesign.category}</p>
                <div className="flex space-x-2">
                  <Button>Usar Diseño</Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedDesign(null)}
                  >
                    Cerrar
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Gallery;