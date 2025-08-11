import React, { useState, useEffect, useMemo } from 'react';
import { 
  Grid2X2, 
  List, 
  Filter, 
  Search, 
  SunMedium, 
  Moon 
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

// Simulated gallery data (replace with actual backend/CMS integration)
const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Tazas Corporativas ACME',
    category: 'Empresarial',
    description: 'Diseño personalizado para empresa ACME',
    imageUrl: '/gallery/corporate-mugs.jpg',
    tags: ['tazas', 'corporativo', '2024']
  },
  {
    id: 2,
    title: 'Kit de Regalos Personalizados',
    category: 'Regalos personalizados',
    description: 'Set de regalos únicos para eventos especiales',
    imageUrl: '/gallery/personalized-gifts.jpg',
    tags: ['regalos', 'personalizado', 'kit']
  },
  // Add more items...
];

const CATEGORIES = [
  'Empresarial',
  'Regalos personalizados',
  'Eventos corporativos',
  'Diseños temáticos',
  'Proyectos especiales'
];

const Gallery = () => {
  // State Management
  const [viewMode, setViewMode] = useState('grid');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  // Lazy Loading State
  const [visibleItems, setVisibleItems] = useState(6);
  const [isLoading, setIsLoading] = useState(false);

  // Filtered and Processed Gallery Items
  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter(item => 
      (selectedCategory ? item.category === selectedCategory : true) &&
      (searchTerm 
        ? item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        : true)
    );
  }, [selectedCategory, searchTerm]);

  // Lazy Load Handler
  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate async loading
    setTimeout(() => {
      setVisibleItems(prev => prev + 6);
      setIsLoading(false);
    }, 500);
  };

  // Detailed View Modal
  const renderDetailModal = () => {
    if (!selectedItem) return null;

    return (
      <Dialog 
        open={!!selectedItem} 
        onOpenChange={() => setSelectedItem(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedItem.title}</DialogTitle>
          </DialogHeader>
          <div className="grid md:grid-cols-2 gap-4">
            <img 
              src={selectedItem.imageUrl} 
              alt={selectedItem.title} 
              className="w-full h-auto object-cover rounded-lg"
            />
            <div>
              <p className="text-sm text-muted-foreground">
                {selectedItem.description}
              </p>
              <div className="mt-4">
                <strong>Categoría:</strong> {selectedItem.category}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedItem.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div 
      className={`min-h-screen p-6 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'
      } transition-colors duration-300`}
    >
      {/* Header and Controls */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Galería de Trabajos de Sublimación
        </h1>
        
        {/* Theme Toggle */}
        <Button 
          variant="outline" 
          size="icon"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <SunMedium /> : <Moon />}
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* Category Filter */}
        <Select 
          value={selectedCategory} 
          onValueChange={setSelectedCategory}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map(category => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Search Input */}
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Buscar proyectos..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* View Mode Toggle */}
        <div className="flex gap-2">
          <Button 
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            onClick={() => setViewMode('grid')}
          >
            <Grid2X2 className="mr-2" /> Cuadrícula
          </Button>
          <Button 
            variant={viewMode === 'list' ? 'default' : 'outline'}
            onClick={() => setViewMode('list')}
          >
            <List className="mr-2" /> Lista
          </Button>
        </div>
      </div>

      {/* Gallery Grid/List View */}
      <div 
        className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-3 gap-4' 
            : 'space-y-4'
        }
      >
        {filteredItems.slice(0, visibleItems).map(item => (
          <div 
            key={item.id}
            className={`
              ${viewMode === 'list' ? 'flex items-center space-x-4' : ''}
              hover:shadow-lg transition-all duration-300 rounded-lg overflow-hidden
            `}
            onClick={() => setSelectedItem(item)}
          >
            <img 
              src={item.imageUrl} 
              alt={item.title}
              className={`
                object-cover
                ${viewMode === 'grid' ? 'w-full h-64' : 'w-48 h-48'}
              `}
            />
            {viewMode === 'list' && (
              <div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.category}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {visibleItems < filteredItems.length && (
        <div className="text-center mt-6">
          <Button 
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? 'Cargando...' : 'Cargar más'}
          </Button>
        </div>
      )}

      {/* Detail View Modal */}
      {renderDetailModal()}
    </div>
  );
};

export default Gallery;