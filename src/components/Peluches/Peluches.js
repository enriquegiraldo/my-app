import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  ShirtIcon, 
  UploadIcon, 
  PaletteIcon, 
  UsersIcon, 
  SettingsIcon 
} from 'lucide-react';
// Subcomponentes
import DesignTool from '../Subcomponentes/DesignTool';
import AdminLogin from '../Subcomponentes/AdminLogin';
import Gallery from '../Subcomponentes/Gallery';
import PriceList from '../Subcomponentes/PriceList';
import Checkout from '../Subcomponentes/Checkout';
import ProfessionalReview from '../Subcomponentes/ProfessionalReview';

const API_BASE_URL = 'http://localhost:8080/api';

export const tshirtDesignService = {
  // Métodos para interactuar con backend
  uploadDesign: async (designData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/designs`, designData);
      return response.data;
    } catch (error) {
      console.error('Error uploading design', error);
      throw error;
    }
  },

  getDesigns: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/designs`);
      return response.data;
    } catch (error) {
      console.error('Error fetching designs', error);
      throw error;
    }
  },

  // Otros métodos como crear pedido, obtener precios, etc.
}

// Context para manejar estado global (simulado)
const TshirtDesignContext = React.createContext();

const TshirtDesignStudio = () => {
  const [activeSection, setActiveSection] = useState('design');
  const [isAdmin, setIsAdmin] = useState(false);
  const [userDesigns, setUserDesigns] = useState([]);
  const [orders, setOrders] = useState([]);
  const [professionalReview, setProfessionalReview] = useState(null);

  // Contexto para compartir estado
  const contextValue = {
    userDesigns,
    setUserDesigns,
    orders,
    setOrders,
    setProfessionalReview
  };

  const renderSection = () => {
    switch(activeSection) {
      case 'design':
        return (
          <DesignTool 
            userDesigns={userDesigns}
            setUserDesigns={setUserDesigns}
            setProfessionalReview={setProfessionalReview}
          />
        );
      case 'gallery':
        return <Gallery />;
      case 'prices':
        return <PriceList />;
      case 'checkout':
        return <Checkout orders={orders} setOrders={setOrders} />;
      default:
        return null;
    }
  };

  return (
    <TshirtDesignContext.Provider value={contextValue}>
      <div className="tshirt-design-studio p-4 bg-gray-50 min-h-screen">
        <Card className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center p-4 border-b">
            <h1 className="text-2xl font-bold flex items-center">
              <ShirtIcon className="mr-2" /> Taller de Estampado de Camisetas
            </h1>
            <div className="flex items-center space-x-2">
              {!isAdmin && (
                <Button 
                  variant="outline" 
                  onClick={() => setIsAdmin(true)}
                  className="flex items-center"
                >
                  <SettingsIcon className="mr-2 h-4 w-4" /> Modo Administrador
                </Button>
              )}
            </div>
          </div>

          {isAdmin ? (
            <AdminLogin onAdminExit={() => setIsAdmin(false)} />
          ) : (
            <>
              <nav className="flex justify-center space-x-4 p-4 bg-gray-100">
                <Button 
                  variant={activeSection === 'design' ? 'default' : 'ghost'}
                  onClick={() => setActiveSection('design')}
                  className="flex items-center"
                >
                  <PaletteIcon className="mr-2 h-4 w-4" /> Diseño
                </Button>
                <Button 
                  variant={activeSection === 'gallery' ? 'default' : 'ghost'}
                  onClick={() => setActiveSection('gallery')}
                  className="flex items-center"
                >
                  <UsersIcon className="mr-2 h-4 w-4" /> Galería
                </Button>
                <Button 
                  variant={activeSection === 'prices' ? 'default' : 'ghost'}
                  onClick={() => setActiveSection('prices')}
                  className="flex items-center"
                >
                  <UploadIcon className="mr-2 h-4 w-4" /> Precios
                </Button>
                <Button 
                  variant={activeSection === 'checkout' ? 'default' : 'ghost'}
                  onClick={() => setActiveSection('checkout')}
                  className="flex items-center"
                >
                  <ShirtIcon className="mr-2 h-4 w-4" /> Pedidos
                </Button>
              </nav>

              <div className="p-6">
                {renderSection()}
              </div>

              {professionalReview && (
                <ProfessionalReview 
                  review={professionalReview}
                  onClose={() => setProfessionalReview(null)}
                />
              )}
            </>
          )}
        </Card>
      </div>
    </TshirtDesignContext.Provider>
  );
};

export default TshirtDesignStudio;

// Custom hook para usar el contexto
export const useTshirtDesignContext = () => {
  const context = useContext(TshirtDesignContext);
  if (!context) {
    throw new Error('useTshirtDesignContext must be used within a TshirtDesignContext');
  }
  return context;
};