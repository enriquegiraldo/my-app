import React, { useState } from 'react';
import Coverflow from './Coverflow/Coverflow';
import Breadcrumbs from './Breadcrumbs/Breadcrumbs';
import './HomePage.css';

// Import all necessary components
import PosillosComponent from './Posillos/PosillosComponent';
import CamisetasComponent from './Camisetas/CamisetasComponent';
import TazasComponent from './Tazas/TazasComponent';
import Anchetas from './Anchetas/Anchetas';
import DesayunoComponent from './Desayunos/DesayunoComponent';
import GorraComponent from './Gorras/GorraComponent';
import Login from './Login/Login';
import Papeleria from './Papeleria/Papeleria';
import Peluches from './Peluches/Peluches';
import Tecnologias from './Tecnologias/Tecnologias';
import LoginForm from './LoginComponet';



function HomePage({ 
  topTitle, 
  bottomTitle, 
  topImages, 
  bottomImages,
  topComponentTypes,  
  bottomComponentTypes,
  topLinks,
  bottomLinks
}) {
  const [currentComponent, setCurrentComponent] = useState(null);
  const [isCoverflowVisible, setIsCoverflowVisible] = useState(true);
  const handleNavigation = (componentType) => {
    setCurrentComponent(componentMap[componentType]);
  };

  // Component mapping
// Ajusta la ruta según tu estructura

const componentMap = {
    'posillos': <PosillosComponent />,
    'camisetas': <CamisetasComponent />,
    'tazas': <TazasComponent />,
    'Anchetas': <Anchetas/>,
    'Desayunos': <DesayunoComponent/>,
    'Gorras': <GorraComponent/>,
    'Login': (
        <div className="login-wrapper">
            <Login onNavigate={handleNavigation}/>
        </div>
    ),
    'LoginForm': (  // Nuevo componente añadido
        <div className="login-form-wrapper">
            <LoginForm onNavigate={handleNavigation}/>

        </div>
    ),
    'Papeleria': <Papeleria/>,
    'Peluches': <Peluches/>,
    'Tecnologias': <Tecnologias/>
};

  // Handle component change
  const handleComponentChange = (componentType) => {
    setCurrentComponent(componentMap[componentType]);
    setIsCoverflowVisible(false);
  };

  // Return to Coverflow
  const handleBackToCoverflow = () => {
    setCurrentComponent(null);
    setIsCoverflowVisible(true);
  };

  return (
    <div 
      className="home-page-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden'
      }}
    >
      <div 
        className="scrollable-content"
        style={{
          overflowY: 'auto',
          height: '100%',
          width: '100%'
        }}
      >
        <div 
          className="home-page"
          style={{
            backgroundImage: `url('/imagenes/TiendaGrande.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            minHeight: '100%',
            position: 'relative'
          }}
        >
          {/* Breadcrumbs */}
          <Breadcrumbs />
          
          {/* Conditional rendering based on Coverflow state */}
          {isCoverflowVisible ? (
            <>
              {/* Top Services Section */}
              <section className="home-section coverflow-container-arriba">
                <div className="section-header">
                  <h2 className="tituloArriba">{topTitle}</h2>
                  <div className="section-divider"></div>
                </div>
                
                <Coverflow 
                  images={topImages} 
                  componentTypes={topComponentTypes}
                  onComponentChange={handleComponentChange}
                  type="top"
                  className="services-coverflow"
                />
              </section>

              {/* Bottom Products Section */}
              <section className="home-section coverflow-container-abajo">
                <div className="section-header">
                  <h2 className="tituloAbajo">{bottomTitle}</h2>
                  <div className="section-divider"></div>
                </div>
                
                <Coverflow 
                  images={bottomImages} 
                  componentTypes={bottomComponentTypes}
                  onComponentChange={handleComponentChange}
                  type="bottom"
                  className="products-coverflow"
                />
              </section>
            </>
          ) : (
            // Show selected component
            <div className="selected-component-container">
              {currentComponent}
              <button 
                onClick={handleBackToCoverflow} 
                className="back-to-coverflow-btn"
                aria-label="Volver a la página principal"
              >
                Volver al Inicio
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;